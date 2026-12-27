#!/usr/bin/env node
/**
 * Production build verification (ARCHITECTURE.md §3.2, §5; REQUIREMENTS NFR-009, NFR-012).
 *
 * Usage: node scripts/check-dist.mjs [distDir]      (default: ./dist)
 *
 * Checks the production build output for:
 *   1. Structure: index.html exists and every local asset it references exists,
 *      including at least one JavaScript module entry.
 *   2. Development placeholders: the [PLACEHOLDER] marker and every string value
 *      found in src/content/placeholders/ (raw and JavaScript-escaped forms).
 *   3. Confidential patterns: private IPv4 addresses (RFC 1918) and common
 *      credential formats (private keys, AWS access keys, GitHub and Slack tokens).
 *
 * Only text assets are scanned; binary files (images, fonts, PDFs) are skipped.
 * Matched values are never printed, only the rule, file and match count, so CI
 * logs do not expose anything sensitive.
 *
 * IMPORTANT: these automated checks SUPPLEMENT, and do not replace, manual
 * content and security review before every commit and release. They cannot
 * detect confidential information that does not match a known pattern.
 *
 * Exit codes: 0 = passed, 1 = violations found or the check could not run.
 * Uses only built-in Node.js modules.
 */
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.resolve(process.argv[2] ?? path.join(repoRoot, 'dist'))
const placeholderDir = path.join(repoRoot, 'src', 'content', 'placeholders')

const TEXT_EXTENSIONS = new Set([
  '.html', '.htm', '.js', '.mjs', '.cjs', '.css', '.json', '.map',
  '.txt', '.xml', '.svg', '.webmanifest', '.md',
])
const TEXT_FILENAMES = new Set(['_headers', '_redirects'])
const PLACEHOLDER_MARKER = '[PLACEHOLDER]'
/** Shorter placeholder strings are ignored to avoid matching ordinary words. */
const MIN_PLACEHOLDER_LENGTH = 8

const SECRET_PATTERNS = [
  { rule: 'private-key', pattern: /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/g },
  { rule: 'aws-access-key', pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g },
  { rule: 'github-token', pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})\b/g },
  { rule: 'slack-token', pattern: /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g },
]

/**
 * Dotted quads not embedded in longer dotted number sequences (such as
 * "1.10.0.0.2"), so ordinary version numbers are not matched.
 */
const IPV4_CANDIDATE = /(?<![\d.])\d{1,3}(?:\.\d{1,3}){3}(?!\d|\.\d)/g

// ---------------------------------------------------------------------------

function toPosix(filePath) {
  return path.relative(process.cwd(), filePath).split(path.sep).join('/')
}

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(dir, entry.name)
      return entry.isDirectory() ? listFiles(fullPath) : [fullPath]
    }),
  )
  return files.flat()
}

function isTextFile(filePath) {
  const name = path.basename(filePath)
  return TEXT_FILENAMES.has(name) || TEXT_EXTENSIONS.has(path.extname(name).toLowerCase())
}

/** Returns true for a canonical private (RFC 1918) IPv4 address. */
function isPrivateIPv4(candidate) {
  const parts = candidate.split('.')
  if (parts.some((part) => part.length > 1 && part.startsWith('0'))) return false
  const octets = parts.map(Number)
  if (octets.some((octet) => octet > 255)) return false
  const [a, b] = octets
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

function countMatches(text, pattern) {
  return [...text.matchAll(pattern)].length
}

// --- Placeholder values ----------------------------------------------------

/** Decodes the escape sequences of a JavaScript string literal body. */
function unescapeLiteral(body) {
  return body.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, esc) => {
    if (esc.startsWith('u{')) return String.fromCodePoint(parseInt(esc.slice(2, -1), 16))
    if (esc.startsWith('u') && esc.length === 5) return String.fromCharCode(parseInt(esc.slice(1), 16))
    if (esc.startsWith('x') && esc.length === 3) return String.fromCharCode(parseInt(esc.slice(1), 16))
    return { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' }[esc] ?? esc
  })
}

/**
 * Extracts string literal values from placeholder source files without
 * executing them. Comments, module specifiers and template literals with
 * ${...} expressions are ignored.
 */
function extractStringLiterals(source) {
  const token =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\$]|\\[\s\S]|\$(?!\{))*)`/g
  const values = []
  for (const match of source.matchAll(token)) {
    if (match[1] !== undefined) continue
    const preceding = source.slice(Math.max(0, match.index - 12), match.index)
    if (/\b(?:from|import)\s*\(?\s*$/.test(preceding)) continue
    const body = match[2] ?? match[3] ?? match[4]
    values.push(unescapeLiteral(body))
  }
  return values
}

/** Forms a string may take in bundled output: raw, or with escaped characters. */
function searchVariants(value) {
  const escapeNonAscii = (text, upper) =>
    text.replace(/[^\x20-\x7e]/g, (char) => {
      const hex = char.charCodeAt(0).toString(16).padStart(4, '0')
      return `\\u${upper ? hex.toUpperCase() : hex}`
    })
  const bases = [value, escapeNonAscii(value, false), escapeNonAscii(value, true)]
  const variants = bases.flatMap((base) => [base, base.replaceAll('"', '\\"'), base.replaceAll("'", "\\'")])
  return [...new Set(variants)]
}

async function loadPlaceholderValues() {
  let files
  try {
    files = (await listFiles(placeholderDir)).filter((file) => /\.tsx?$/.test(file))
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
  const values = []
  for (const file of files) {
    const literals = extractStringLiterals(await readFile(file, 'utf8'))
    for (const literal of literals) {
      const value = literal.trim()
      if (value.length >= MIN_PLACEHOLDER_LENGTH && value !== PLACEHOLDER_MARKER) {
        values.push({ source: toPosix(file), variants: searchVariants(value) })
      }
    }
  }
  return values
}

// --- Checks -----------------------------------------------------------------

async function checkStructure(violations) {
  let info
  try {
    info = await stat(distDir)
  } catch {
    violations.push({ rule: 'structure', file: toPosix(distDir), detail: 'build output directory not found' })
    return false
  }
  if (!info.isDirectory()) {
    violations.push({ rule: 'structure', file: toPosix(distDir), detail: 'not a directory' })
    return false
  }

  const indexPath = path.join(distDir, 'index.html')
  let html
  try {
    html = await readFile(indexPath, 'utf8')
  } catch {
    violations.push({ rule: 'structure', file: toPosix(indexPath), detail: 'index.html not found' })
    return false
  }

  const references = [...html.matchAll(/\b(?:src|href)="(\/[^"#?]*)"/g)].map((match) => match[1])
  const hasModuleEntry = /<script\b[^>]*\btype="module"[^>]*\bsrc="\/[^"]+\.js"/.test(html)
  if (!hasModuleEntry) {
    violations.push({ rule: 'structure', file: toPosix(indexPath), detail: 'no JavaScript module entry referenced' })
  }
  for (const reference of new Set(references)) {
    const target = path.join(distDir, ...reference.split('/').filter(Boolean))
    try {
      await stat(target)
    } catch {
      violations.push({ rule: 'structure', file: toPosix(indexPath), detail: `referenced asset missing (${reference})` })
    }
  }
  return true
}

async function checkContent(violations, placeholderValues) {
  const files = await listFiles(distDir)
  let scanned = 0
  let skipped = 0

  for (const file of files) {
    if (!isTextFile(file)) {
      skipped++
      continue
    }
    scanned++
    const text = await readFile(file, 'utf8')
    const rel = toPosix(file)

    const markerCount = text.split(PLACEHOLDER_MARKER).length - 1
    if (markerCount > 0) violations.push({ rule: 'placeholder-marker', file: rel, count: markerCount })

    for (const { source, variants } of placeholderValues) {
      const count = variants.reduce((sum, variant) => sum + (text.split(variant).length - 1), 0)
      if (count > 0) violations.push({ rule: 'placeholder-value', file: rel, count, detail: `value from ${source}` })
    }

    const privateIps = [...text.matchAll(IPV4_CANDIDATE)].filter((match) => isPrivateIPv4(match[0])).length
    if (privateIps > 0) violations.push({ rule: 'private-ipv4', file: rel, count: privateIps })

    for (const { rule, pattern } of SECRET_PATTERNS) {
      const count = countMatches(text, pattern)
      if (count > 0) violations.push({ rule, file: rel, count })
    }
  }
  return { scanned, skipped }
}

// --- Main -------------------------------------------------------------------

async function main() {
  console.log(`check-dist: verifying ${toPosix(distDir)}/`)
  const violations = []

  const structureOk = await checkStructure(violations)
  let stats = { scanned: 0, skipped: 0 }
  let placeholderCount = 0
  if (structureOk) {
    const placeholderValues = await loadPlaceholderValues()
    placeholderCount = placeholderValues.length
    stats = await checkContent(violations, placeholderValues)
  }

  console.log(
    `check-dist: scanned ${stats.scanned} text file(s), skipped ${stats.skipped} binary file(s), ` +
      `checked ${placeholderCount} known placeholder value(s)`,
  )

  if (violations.length > 0) {
    console.error(`check-dist: FAILED with ${violations.length} violation(s). Matched values are not shown.`)
    for (const { rule, file, count, detail } of violations) {
      const parts = [`  ✗ [${rule}] ${file}`]
      if (count) parts.push(`(${count} match${count === 1 ? '' : 'es'})`)
      if (detail) parts.push(`: ${detail}`)
      console.error(parts.join(' '))
    }
    process.exitCode = 1
    return
  }

  console.log('check-dist: passed. Automated checks supplement, but do not replace, manual review.')
}

main().catch((error) => {
  console.error(`check-dist: could not complete: ${error.message}`)
  process.exitCode = 1
})
