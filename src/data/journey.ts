// The journey, 2019 to 2025. One card per year.
import datacenter1 from '../assets/img/datacenter-1.webp'
import datacenter1Small from '../assets/img/datacenter-1-640.webp'
import datacenter2 from '../assets/img/datacenter-2.webp'
import datacenter2Small from '../assets/img/datacenter-2-640.webp'
import digitalCrossroads from '../assets/img/digital-crossroads.webp'
import digitalCrossroadsSmall from '../assets/img/digital-crossroads-640.webp'
import fultonMarket from '../assets/img/fulton-market.webp'
import fultonMarketSmall from '../assets/img/fulton-market-640.webp'
import lakeviewGreen from '../assets/img/lakeview-green.webp'
import lakeviewGreenSmall from '../assets/img/lakeview-green-640.webp'
import perpetualGrid from '../assets/img/perpetual-grid.webp'
import soli3 from '../assets/img/soli-3.webp'
import soli3Small from '../assets/img/soli-3-640.webp'
import type { Photo } from './site'

export interface JourneyEntry {
  year: number
  title: string
  copy: string
  photo: Photo
  /** 'contain' marks an illustration that sits on a light padded tile instead of filling the frame. */
  fit: 'cover' | 'contain'
}

export const journeyCopy = {
  title: 'Our journey',
  lead: 'From foundation to digital infrastructure leadership.',
}

export const journey: JourneyEntry[] = [
  {
    year: 2019,
    title: 'Foundation',
    copy: 'Dave Pavlik and John Krappman launch Decennial Group, pairing 15+ years in energy infrastructure with 35+ years in real estate investment.',
    photo: {
      src: fultonMarket,
      width: 960,
      height: 720,
      alt: 'The Fulton Market District sign over a Chicago street at dusk',
      small: fultonMarketSmall,
    },
    fit: 'cover',
  },
  {
    year: 2020,
    title: 'First proof of concept',
    copy: 'Decennial becomes one of the first investment managers to reach $100 million in assets under management in qualified opportunity zone investments.',
    photo: {
      src: lakeviewGreen,
      width: 960,
      height: 528,
      alt: 'Aerial view of the Lakeview Green apartment community',
      small: lakeviewGreenSmall,
    },
    fit: 'cover',
  },
  {
    year: 2021,
    title: 'Entry into digital infrastructure',
    copy: 'Decennial acquires the Digital Crossroads campus with Principal Real Estate Investors, mid-development and less than 1% occupied. Its Soli program makes it the largest U.S. investor-developer of controlled environment agriculture facilities.',
    photo: {
      src: soli3,
      width: 960,
      height: 639,
      alt: 'Rows of seedlings growing inside a controlled environment agriculture facility',
      small: soli3Small,
    },
    fit: 'cover',
  },
  {
    year: 2022,
    title: 'Building tactical capabilities',
    copy: 'Perpetual Grid launches as the dedicated energy infrastructure and utility solutions company: power procurement, interconnection and regulatory work for data centers.',
    photo: {
      src: perpetualGrid,
      width: 1200,
      height: 675,
      alt: 'Illustration of a connected energy system with solar panels, wind turbines and storage',
    },
    fit: 'contain',
  },
  {
    year: 2023,
    title: 'Strategic pivot',
    copy: 'Decennial commits entirely to digital infrastructure and founds Empirix Partners for mission-critical supply chain. Digital Crossroads stabilizes in 22 months with CoreWeave, Sony and Cloudflare.',
    photo: {
      src: digitalCrossroads,
      width: 960,
      height: 639,
      alt: 'The Digital Crossroads data center building at dusk',
      small: digitalCrossroadsSmall,
    },
    fit: 'cover',
  },
  {
    year: 2024,
    title: 'Scaling the platform',
    copy: 'The CoreWeave relationship grows into a $2.3 billion development program. Joint ventures including DECI add 200+ employees and coverage across 15+ countries.',
    photo: {
      src: datacenter1,
      width: 960,
      height: 639,
      alt: 'Power distribution units on the floor of a data hall',
      small: datacenter1Small,
    },
    fit: 'cover',
  },
  {
    year: 2025,
    title: 'Industry leadership',
    copy: '$500 million deployed and zero investor or lender defaults. The immediate pipeline is $2.8 billion in project costs, with another 2GW of power capacity in due diligence.',
    photo: {
      src: datacenter2,
      width: 960,
      height: 639,
      alt: 'A corridor of electrical switchgear inside a data center',
      small: datacenter2Small,
    },
    fit: 'cover',
  },
]
