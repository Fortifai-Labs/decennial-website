// The integrated platform: two pillars, Tactical Operations beneath both, capabilities, active platforms.
import datacenter3 from '../assets/img/datacenter-3.webp'
import datacenter3Small from '../assets/img/datacenter-3-640.webp'
import soli1 from '../assets/img/soli-1.webp'
import soli1Small from '../assets/img/soli-1-640.webp'
import type { Photo } from './site'

export interface Pillar {
  title: string
  copy: string
}

export interface TacticalCompany {
  name: string
  copy: string
  href: string
  /** Sub-brand surface color. */
  surface: string
  /** Sub-brand accent color. */
  accent: string
}

export interface ActivePlatform {
  title: string
  photo: Photo
}

export const platformCopy = {
  title: 'Our integrated platform',
  lead: 'Three parts that work as one, from land and power to capital and operations.',
  capabilitiesTitle: 'Full spectrum capabilities',
  activePlatformsTitle: 'Active platforms',
}

/** Row 1: two equal panels side by side. */
export const pillars: Pillar[] = [
  {
    title: 'Decennial Development',
    copy: 'Site diligence, entitlement, construction management and turnkey delivery of mission-critical facilities, all in house.',
  },
  {
    title: 'Decennial Capital',
    copy: 'Commingled funds, separately managed accounts and joint ventures, structured for returns and execution certainty.',
  },
]

/** Row 2: one panel spanning both columns, holding the two company tiles. */
export const tacticalOperations: Pillar & { companies: TacticalCompany[] } = {
  title: 'Tactical Operations',
  copy: 'Energy, data and supply chain services that turn cost centers into profit centers.',
  companies: [
    {
      name: 'Perpetual Grid',
      copy: 'Power procurement, interconnection and utility solutions.',
      href: 'https://perpetualgrid.com',
      surface: '#1F035B',
      accent: '#9883E5',
    },
    {
      name: 'Empirix Partners',
      copy: 'Mission-critical supply chain and strategic sourcing.',
      href: 'https://empirixpartners.com',
      surface: '#013823',
      accent: '#94d4b6',
    },
  ],
}

export const capabilities: string[] = [
  'Turnkey development',
  'Customer and tenant origination',
  'In-house energy and supply chain expertise',
  'Full-stack capital management',
  'Ongoing property operations',
  'Construction management',
  'Strategy development',
]

export const activePlatforms: ActivePlatform[] = [
  {
    title: 'Data centers and information technology',
    photo: {
      src: datacenter3,
      width: 1200,
      height: 798,
      alt: 'Rows of server cabinets inside a data hall',
      small: datacenter3Small,
    },
  },
  {
    title: 'Energy-intensive build-to-suits',
    photo: {
      src: soli1,
      width: 1200,
      height: 568,
      alt: 'Exterior of a Soli controlled environment agriculture facility',
      small: soli1Small,
    },
  },
]
