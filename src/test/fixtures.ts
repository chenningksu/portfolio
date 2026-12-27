import type { PortfolioContent } from '../types/content'

/** Fictional content for component tests (CR-07). Not real professional information. */
export const testContent: PortfolioContent = {
  site: { approved: true, heading: 'Test Site' },
  profile: {
    approved: true,
    name: 'Alex Example',
    title: 'Fictional Test Engineer',
    introduction: 'A fictional introduction used only by automated tests.',
    headshot: { src: '/test-headshot.jpg', alt: 'Portrait of Alex Example', width: 400, height: 400 },
  },
  about: {
    approved: true,
    paragraphs: ['First fictional about paragraph.', 'Second fictional about paragraph.'],
  },
  education: [
    {
      approved: true,
      institution: 'Example University',
      degree: 'Bachelor of Science in Testing',
      details: [
        { label: 'Expected graduation', value: 'Spring 2099' },
        { label: 'Cumulative GPA', value: '4.00' },
      ],
    },
  ],
  links: [
    { approved: true, id: 'github', label: 'GitHub profile', href: 'https://example.com/github' },
    { approved: true, id: 'linkedin', label: 'LinkedIn profile', href: 'https://example.com/linkedin' },
  ],
}
