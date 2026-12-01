// Global reach: copy, figures and the recolored map used as the globe texture.
import globeMap from '../assets/img/globe-map.webp'
import type { Figure, Photo } from './site'
import { team } from './team'

export const reachCopy = {
  title: 'Global reach with local expertise',
  lead: 'Decennial Group operates across multiple continents, delivering critical infrastructure and energy solutions to markets worldwide.',
}

export const reachFigures: Figure[] = [
  { value: String(team.length), label: 'Decennial team members' },
  { value: '200+', label: 'Employees through formal joint ventures' },
  { value: '15+', label: 'Countries with active development and operations' },
]

/** Globe texture and flat fallback. Ocean #241a2a, land #5a4468, highlighted countries #ebbe07. */
export const globeTexture: Photo = {
  src: globeMap,
  width: 4096,
  height: 2239,
  alt: 'World map with the countries where Decennial Group and its joint ventures operate highlighted',
}

export const globeColors = {
  ocean: '#241a2a',
  land: '#5a4468',
  highlight: '#ebbe07',
} as const
