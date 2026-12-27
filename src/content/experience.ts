import type { ExperienceEntry } from '../types/content'

/**
 * Professional experience, most recent first. Publication approved by the
 * owner (REQUIREMENTS §4.4). Organizations use approved generic descriptions;
 * employer names are intentionally not published.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    approved: true,
    id: 'server-administrator',
    role: 'Server Administrator',
    organization: 'Local Government — Information Technology',
    startYear: 2021,
    highlights: [
      'Enterprise systems administration and infrastructure.',
      'Python and Flask application development.',
      'PowerShell and PowerCLI automation.',
      'Enterprise API integration and workflow automation.',
    ],
  },
  {
    approved: true,
    id: 'process-control-supervisor',
    role: 'Process Control Supervisor',
    organization: 'Public Water Utility',
    startYear: 2021,
    endYear: 2021,
    highlights: [
      'Technical leadership supporting industrial control systems.',
      'Coordination of system maintenance and operational reliability.',
    ],
  },
  {
    approved: true,
    id: 'process-control-analyst',
    role: 'Process Control Analyst',
    organization: 'Public Water Utility',
    startYear: 2017,
    endYear: 2021,
    highlights: [
      'Development and maintenance of SCADA applications.',
      'Industrial systems integration and communications.',
      'Support of mission-critical operational systems.',
    ],
  },
]
