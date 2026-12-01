// The 30 people, alphabetical by last name, transcribed from the previous site.
// Photos are the optimized 400x400 webp files (see scripts/optimize-images.py).
// Catherine Carter's photo comes from the original elizabethCarter.png, as on the old site.
import angelaArriaga from '../assets/img/team/angela-arriaga.webp'
import carterBarczak from '../assets/img/team/carter-barczak.webp'
import catherineCarter from '../assets/img/team/catherine-carter.webp'
import williamCarter from '../assets/img/team/william-carter.webp'
import chaseCook from '../assets/img/team/chase-cook.webp'
import robCumbelich from '../assets/img/team/rob-cumbelich.webp'
import angelaDuncan from '../assets/img/team/angela-duncan.webp'
import nateDziwulski from '../assets/img/team/nate-dziwulski.webp'
import tateFerguson from '../assets/img/team/tate-ferguson.webp'
import scottGoodman from '../assets/img/team/scott-goodman.webp'
import scottHagood from '../assets/img/team/scott-hagood.webp'
import kostaHontos from '../assets/img/team/kosta-hontos.webp'
import johnKellam from '../assets/img/team/john-kellam.webp'
import kevinKennedy from '../assets/img/team/kevin-kennedy.webp'
import ajKrappman from '../assets/img/team/aj-krappman.webp'
import johnKrappman from '../assets/img/team/john-krappman.webp'
import joeKreeger from '../assets/img/team/joe-kreeger.webp'
import kaitlynLeahy from '../assets/img/team/kaitlyn-leahy.webp'
import lukeLyons from '../assets/img/team/luke-lyons.webp'
import owenMccarthy from '../assets/img/team/owen-mccarthy.webp'
import davidPavlik from '../assets/img/team/david-pavlik.webp'
import zacharyPena from '../assets/img/team/zachary-pena.webp'
import adamPleasant from '../assets/img/team/adam-pleasant.webp'
import markPruitt from '../assets/img/team/mark-pruitt.webp'
import paulRambo from '../assets/img/team/paul-rambo.webp'
import rebeccaRose from '../assets/img/team/rebecca-rose.webp'
import audreySimpson from '../assets/img/team/audrey-simpson.webp'
import ethanSummers from '../assets/img/team/ethan-summers.webp'
import willWebb from '../assets/img/team/will-webb.webp'
import malcolmWeems from '../assets/img/team/malcolm-weems.webp'

export type Company =
  | 'Decennial Group'
  | 'DX Management'
  | 'Decennial Tactical Operations'
  | 'Empirix Partners'
  | 'Perpetual Grid'

export interface Person {
  name: string
  company: Company
  role: string
  /** Kept in the data, not rendered on the page. */
  bio: string
  linkedin: string
  /** 400x400 webp URL. */
  photo: string
}

/** Dot color shown next to each company name. */
export const companyColor: Record<Company, string> = {
  'Decennial Group': '#1d1a20',
  'DX Management': '#8a8a90',
  'Decennial Tactical Operations': '#ebbe07',
  'Empirix Partners': '#013823',
  'Perpetual Grid': '#1F035B',
}

export const teamCopy = {
  title: 'The team',
  lead: 'World-class expertise across energy infrastructure, real estate development, and capital markets.',
}

export const PHOTO_SIZE = 400

export const team: Person[] = [
  {
    name: 'Angela Arriaga',
    company: 'DX Management',
    role: 'Associate, Finance',
    bio: 'Manages financial operations and reporting for DX Management, supporting infrastructure asset performance tracking.',
    linkedin: 'https://www.linkedin.com/in/angela-arriaga-65116221/',
    photo: angelaArriaga,
  },
  {
    name: 'Carter Barczak',
    company: 'Empirix Partners',
    role: 'Associate',
    bio: 'Supports procurement operations and vendor management for mission-critical data center supply chain programs.',
    linkedin: 'https://www.linkedin.com/in/carter-barczak-0402bb226/',
    photo: carterBarczak,
  },
  {
    name: 'Catherine Carter',
    company: 'Decennial Group',
    role: 'Intern',
    bio: 'Supports operational and research initiatives, gaining hands-on experience in infrastructure investment management.',
    linkedin: 'https://www.linkedin.com/in/catherine-carter-b50421369/',
    photo: catherineCarter,
  },
  {
    name: 'William Carter',
    company: 'Decennial Group',
    role: 'Intern',
    bio: 'Assists with financial modeling and due diligence, building foundational skills in infrastructure investment analysis.',
    linkedin: 'https://www.linkedin.com/in/williamrobertcarter/',
    photo: williamCarter,
  },
  {
    name: 'Chase Cook',
    company: 'Empirix Partners',
    role: 'Vice President',
    bio: 'Leads strategic sourcing and client engagements, delivering cost-effective supply chain solutions for data centers.',
    linkedin: 'https://www.linkedin.com/in/chaseecook/',
    photo: chaseCook,
  },
  {
    name: 'Rob Cumbelich',
    company: 'Empirix Partners',
    role: 'Senior Associate',
    bio: 'Executes strategic sourcing initiatives and vendor negotiations for large-scale data center construction projects.',
    linkedin: 'https://www.linkedin.com/in/rob-cumbelich/',
    photo: robCumbelich,
  },
  {
    name: 'Angela Duncan',
    company: 'Decennial Group',
    role: 'Controller',
    bio: 'Oversees financial reporting and accounting operations, ensuring accuracy across complex investment fund structures.',
    linkedin: 'https://www.linkedin.com/in/angela-uebele/',
    photo: angelaDuncan,
  },
  {
    name: 'Nate Dziwulski',
    company: 'Empirix Partners',
    role: 'Senior Analyst',
    bio: 'Analyzes supply chain data and vendor performance metrics, enabling informed sourcing decisions for infrastructure.',
    linkedin: 'https://www.linkedin.com/in/nathan-dziwulski/',
    photo: nateDziwulski,
  },
  {
    name: 'Tate Ferguson',
    company: 'Empirix Partners',
    role: 'Associate',
    bio: 'Supports procurement analysis and operational projects, contributing to supply chain optimization across client programs.',
    linkedin: 'https://www.linkedin.com/in/tate-ferguson-153a081b6/',
    photo: tateFerguson,
  },
  {
    name: 'Scott Goodman',
    company: 'Decennial Group',
    role: 'Co-Founder & Advisor',
    bio: 'Provides strategic guidance as co-founder, bringing decades of entrepreneurial and investment advisory experience.',
    linkedin: 'https://www.linkedin.com/in/scott-goodman-871891aa/',
    photo: scottGoodman,
  },
  {
    name: 'Scott Hagood',
    company: 'Empirix Partners',
    role: 'Senior Vice President',
    bio: 'Oversees enterprise client relationships and business development, expanding Empirix supply chain service offerings.',
    linkedin: 'https://www.linkedin.com/in/scott-hagood-b1ba3a68/',
    photo: scottHagood,
  },
  {
    name: 'Kosta Hontos',
    company: 'Decennial Group',
    role: 'Director of Information Technology',
    bio: 'Directs IT infrastructure and cybersecurity strategy, enabling secure digital operations across the enterprise.',
    linkedin: 'https://www.linkedin.com/in/kosta-hontos-17807917/',
    photo: kostaHontos,
  },
  {
    name: 'John Kellam',
    company: 'Decennial Group',
    role: 'Intern',
    bio: 'Contributes to deal analysis and project research, developing expertise in critical infrastructure development.',
    linkedin: 'https://www.linkedin.com/in/johnekellam/',
    photo: johnKellam,
  },
  {
    name: 'Kevin Kennedy',
    company: 'Decennial Group',
    role: 'Project Lead, Project 3Gigs',
    bio: 'Leads the 3Gigs data center development initiative, coordinating multi-disciplinary teams for mission-critical delivery.',
    linkedin: 'https://www.linkedin.com/in/kevin-kennedy-7a925791/',
    photo: kevinKennedy,
  },
  {
    name: 'AJ Krappman',
    company: 'Decennial Group',
    role: 'Associate, Marketing',
    bio: 'Supports brand development and marketing initiatives, creating compelling narratives for infrastructure investment audiences.',
    linkedin: 'https://www.linkedin.com/in/aj-k-52b021a6/',
    photo: ajKrappman,
  },
  {
    name: 'John Krappman',
    company: 'Decennial Group',
    role: 'Managing Partner & Co-Founder',
    bio: 'Co-founded Decennial Group, bringing 35+ years of real estate investment and commercial development leadership.',
    linkedin: 'https://www.linkedin.com/in/john-k-654a7019/',
    photo: johnKrappman,
  },
  {
    name: 'Joe Kreeger',
    company: 'Decennial Group',
    role: 'Partner, Operations & General Counsel',
    bio: 'Manages legal operations and corporate governance, bringing extensive counsel experience to infrastructure transactions.',
    linkedin: 'https://www.linkedin.com/in/joe-kreeger-42a46320/',
    photo: joeKreeger,
  },
  {
    name: 'Kaitlyn Leahy',
    company: 'Perpetual Grid',
    role: 'Associate',
    bio: 'Supports energy procurement and regulatory analysis, helping navigate complex utility landscapes for infrastructure.',
    linkedin: 'https://www.linkedin.com/in/kaitlyn-leahy-20159b1a2/',
    photo: kaitlynLeahy,
  },
  {
    name: 'Luke Lyons',
    company: 'Empirix Partners',
    role: 'Senior Analyst',
    bio: 'Performs data-driven supply chain analysis and market research supporting strategic procurement decisions at scale.',
    linkedin: 'https://www.linkedin.com/in/lukelyons/',
    photo: lukeLyons,
  },
  {
    name: 'Owen McCarthy',
    company: 'Decennial Group',
    role: 'Partner, Investment Strategy',
    bio: 'Shapes investment thesis and portfolio construction, identifying high-conviction opportunities in digital infrastructure.',
    linkedin: 'https://www.linkedin.com/in/o-mccarthy/',
    photo: owenMccarthy,
  },
  {
    name: 'David Pavlik',
    company: 'Decennial Group',
    role: 'Managing Partner & Co-Founder',
    bio: 'Co-founded Decennial Group, leading energy infrastructure strategy and structuring large-scale renewable energy projects.',
    linkedin: 'https://www.linkedin.com/in/%F0%9F%8C%8E-david-pavlik-2535579/',
    photo: davidPavlik,
  },
  {
    name: 'Zachary Pena',
    company: 'Decennial Tactical Operations',
    role: 'CEO',
    bio: 'Leads tactical operations across Empirix Partners and Perpetual Grid, driving supply chain and energy solutions.',
    linkedin: 'https://www.linkedin.com/in/zachary-pe%C3%B1a-97731544/',
    photo: zacharyPena,
  },
  {
    name: 'Adam Pleasant',
    company: 'Decennial Group',
    role: 'AI Chief',
    bio: 'Drives AI strategy and automation across enterprise operations, building intelligent systems for infrastructure firms.',
    linkedin: 'https://www.linkedin.com/in/apleasant011/',
    photo: adamPleasant,
  },
  {
    name: 'Mark Pruitt',
    company: 'Decennial Group',
    role: 'Partner, Energy',
    bio: 'Drives energy strategy and power procurement, leveraging deep utility industry relationships for competitive advantage.',
    linkedin: 'https://www.linkedin.com/in/mark-pruitt-2558756/',
    photo: markPruitt,
  },
  {
    name: 'Paul Rambo',
    company: 'Decennial Group',
    role: 'Partner, Delivery',
    bio: 'Leads project delivery with deep data center expertise from critical facilities management at T5 and Equinix.',
    linkedin: 'https://www.linkedin.com/in/paul-rambo-52b78b12a/',
    photo: paulRambo,
  },
  {
    name: 'Rebecca Rose',
    company: 'Empirix Partners',
    role: 'Manager',
    bio: 'Manages procurement workflows and team operations, ensuring seamless delivery of critical supply chain services.',
    linkedin: 'https://www.linkedin.com/in/rebecca-rose-/',
    photo: rebeccaRose,
  },
  {
    name: 'Audrey Simpson',
    company: 'Decennial Group',
    role: 'Vice President, Asset Management',
    bio: 'Leads asset management strategy maximizing portfolio value across digital infrastructure and real estate investments.',
    linkedin: 'https://www.linkedin.com/in/audrey-simpson-10b408a3/',
    photo: audreySimpson,
  },
  {
    name: 'Ethan Summers',
    company: 'Decennial Tactical Operations',
    role: 'Chief of Staff',
    bio: 'Drives cross-functional operations across Empirix Partners and Perpetual Grid, aligning strategy with execution.',
    linkedin: 'https://www.linkedin.com/in/ethansummers/',
    photo: ethanSummers,
  },
  {
    name: 'Will Webb',
    company: 'Perpetual Grid',
    role: 'Vice President',
    bio: 'Leads power procurement strategy and utility negotiations, securing competitive energy solutions for data centers.',
    linkedin: 'https://www.linkedin.com/in/willswebb/',
    photo: willWebb,
  },
  {
    name: 'Malcolm Weems',
    company: 'Decennial Group',
    role: 'Partner, Community Involvement',
    bio: 'Leads community engagement and stakeholder relations, building partnerships that strengthen infrastructure project outcomes.',
    linkedin: 'https://www.linkedin.com/in/malcolm-weems-62844210/',
    photo: malcolmWeems,
  },
]
