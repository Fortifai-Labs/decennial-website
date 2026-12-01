// Site-wide facts and copy: links, contact details, hero, proof figures, footer.
import heroLarge from '../assets/img/hero.webp'
import heroSmall from '../assets/img/hero-1200.webp'
import logoDark from '../assets/img/logo-dark.webp'
import logoWhite from '../assets/img/logo-white.webp'

/** An optimized image with its intrinsic size, so every <img> can set width and height. */
export interface Photo {
  src: string
  width: number
  height: number
  alt: string
  /** A 640px wide copy of the same photo, for the srcset. */
  small?: string
}

/** The widths written by scripts/optimize-images.py for photos that have a small copy. */
export const PHOTO_SMALL_WIDTH = 640

/** srcset for a photo with a small copy; undefined when it has none. */
export const srcSetOf = (photo: Photo) =>
  photo.small ? `${photo.small} ${PHOTO_SMALL_WIDTH}w, ${photo.src} ${photo.width}w` : undefined

export interface LinkItem {
  label: string
  href: string
  /** True for links that leave the site (open in a new tab with rel="noopener noreferrer"). */
  external?: boolean
}

export interface Figure {
  value: string
  label: string
}

export interface Office {
  city: string
  /** Address lines in display order. */
  lines: string[]
  mapsUrl: string
}

/** The white logo, for dark surfaces: the hero photo and the footer. */
export const logo: Photo = {
  src: logoWhite,
  width: 620,
  height: 150,
  alt: 'Decennial Group',
}

/** The same logo in brand aubergine, for light surfaces: the scrolled nav and the menu. */
export const logoOnLight: Photo = { ...logo, src: logoDark }

/** Primary nav anchors, in order. */
export const navLinks: LinkItem[] = [
  { label: 'Platform', href: '#platform' },
  { label: 'Story', href: '#journey' },
  { label: 'Reach', href: '#reach' },
  { label: 'Team', href: '#team' },
  { label: 'Press', href: '#press' },
]

export const investorPortal: LinkItem = {
  label: 'Investor portal',
  href: 'https://services.dataexchange.fiscloudservices.com/LogOn/4373073?redirectUrl=%2FDocument%2F4373073',
  external: true,
}

export const contactLink: LinkItem = { label: 'Contact us', href: '#contact' }

export const emails = {
  general: 'info@decennialgroup.com',
  investors: 'investors@decennialgroup.com',
  press: 'scoop@decennialgroup.com',
} as const

export const offices: Office[] = [
  {
    city: 'Chicago',
    lines: ['216 W Ohio St', 'Chicago, IL 60654'],
    mapsUrl: 'https://maps.google.com/?q=216+W+Ohio+St+Chicago+IL+60654',
  },
  {
    city: 'Denver',
    lines: ['1200 17th St, Suite 1210', 'Denver, CO 80202'],
    mapsUrl: 'https://maps.google.com/?q=1200+17th+St+Suite+1210+Denver+CO+80202',
  },
]

export const linkedinUrl = 'https://www.linkedin.com/company/decennial-group/about/'

export const hero = {
  title: 'Building the infrastructure of tomorrow',
  lead: 'Decennial Group is a multi-strategy investment management and development firm solving the largest challenges at the center of energy, critical infrastructure, and digital real estate.',
  primary: contactLink,
  secondary: { label: 'See the platform', href: '#platform' } as LinkItem,
  image: {
    src: heroLarge,
    width: 1920,
    height: 1280,
    alt: 'Aerial view of the Digital Crossroads data center campus on the shore of Lake Michigan',
  } as Photo,
  /** 1200x800 version for small screens (use in srcset with the 1920 one). */
  imageSmall: {
    src: heroSmall,
    width: 1200,
    height: 800,
    alt: 'Aerial view of the Digital Crossroads data center campus on the shore of Lake Michigan',
  } as Photo,
}

export const proofFigures: Figure[] = [
  { value: '$2.7B', label: 'Active pipeline' },
  { value: '$500M', label: 'Deployed capital' },
  { value: 'Zero', label: 'Investor or lender defaults' },
  { value: '4', label: 'Recessions of experience' },
]

export const contact = {
  title: 'Get in touch',
  lead: 'Reach out to discuss partnership opportunities.',
  lines: [
    { id: 'general', label: 'General', email: emails.general },
    { id: 'investors', label: 'Investors', email: emails.investors },
    { id: 'press', label: 'Press', email: emails.press },
  ],
  pressLine: 'Media inquiries, interviews and press materials.',
  form: {
    /** The form opens the visitor's email app addressed here. There is no backend. */
    to: emails.general,
    subjects: ['General inquiry', 'Support', 'Sales', 'Partnership'],
    submitLabel: 'Send message',
    status:
      'Your email app should open with the message ready to send. If it does not, write to info@decennialgroup.com.',
  },
}

export const footer = {
  line: 'Building partnerships to last decades and beyond.',
  companies: [
    { label: 'Perpetual Grid', href: 'https://perpetualgrid.com', external: true },
    { label: 'Empirix Partners', href: 'https://empirixpartners.com', external: true },
  ] as LinkItem[],
  site: [...navLinks, { label: 'Contact', href: '#contact' }] as LinkItem[],
  investorPortal,
  linkedin: { label: 'LinkedIn', href: linkedinUrl, external: true } as LinkItem,
  /** Call with the current year. */
  copyright: (year: number) => `© ${year} Decennial Group. All rights reserved.`,
}
