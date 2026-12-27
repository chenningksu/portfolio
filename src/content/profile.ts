import headshotUrl from '../assets/christopher-henning.jpg'
import type { Profile } from '../types/content'

/** Owner profile. Publication approved by the owner on 2026-12-26 (REQUIREMENTS §4.4). */
export const profile: Profile = {
  approved: true,
  name: 'Christopher Henning',
  title: 'Software Developer & Enterprise Systems Professional',
  introduction:
    'I build software that connects enterprise systems, automates complex workflows, and solves real-world operational challenges.',
  headshot: {
    src: headshotUrl,
    alt: 'Portrait of Christopher Henning',
    width: 400,
    height: 400,
  },
}
