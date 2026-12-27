import type { EducationEntry } from '../types/content'

/**
 * Education. Publication approved by the owner on 2026-12-26 for the
 * institution, degree, concentration, expected graduation and GPA only
 * (REQUIREMENTS §4.4). Other accomplishments remain pending.
 */
export const education: readonly EducationEntry[] = [
  {
    approved: true,
    institution: 'Kennesaw State University',
    degree: 'Bachelor of Science in Information Technology — Enterprise Systems',
    details: [
      { label: 'Expected graduation', value: 'Spring 2027' },
      { label: 'Cumulative GPA', value: '3.81' },
    ],
  },
]
