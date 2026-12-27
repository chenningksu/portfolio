// Adds DOM matchers such as toBeInTheDocument() to Vitest's expect,
// including their TypeScript types.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Vitest globals are not enabled, so Testing Library cannot register its
// automatic cleanup. Unmount rendered components after every test.
afterEach(() => {
  cleanup()
})
