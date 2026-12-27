import type { PortfolioContent } from '../types/content'
import { about } from './about'
import { education } from './education'
import { experience } from './experience'
import { links } from './links'
import { profile } from './profile'
import { productionSite } from './site'

/** Approved content only (`approved: true`). This is what production builds render. */
export const productionContent: PortfolioContent = {
  site: productionSite,
  profile,
  about,
  experience,
  education,
  links,
}
