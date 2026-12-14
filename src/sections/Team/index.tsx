import { Fragment } from 'react'
import { companyColor, PHOTO_SIZE, team, teamCopy, type Person } from '../../data/team'
import './Team.css'

/** "Co-Founder" stays on one line: a role never breaks at its hyphen. */
function keepTogether(role: string) {
  return role.split(' ').map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      {word.includes('-') ? <span className="team__nowrap">{word}</span> : word}
    </Fragment>
  ))
}

/** Founders, partners and chiefs lead the grid; everyone else follows alphabetically. */
function leadershipRank(person: Person) {
  const { role } = person
  if (role.startsWith('Managing Partner')) return 0
  if (role.includes('Co-Founder')) return 1
  if (role.startsWith('Partner')) return 2
  if (role === 'CEO' || role.endsWith('Chief')) return 3
  if (role.startsWith('Chief')) return 4
  return -1
}

const leadership = team
  .filter((person) => leadershipRank(person) >= 0)
  .sort((a, b) => leadershipRank(a) - leadershipRank(b))
const everyoneElse = team.filter((person) => leadershipRank(person) < 0)

function PersonGrid({ people, lead = false }: { people: Person[]; lead?: boolean }) {
  return (
    <ul className={lead ? 'team__grid team__grid--lead' : 'team__grid'}>
      {people.map((person) => (
        <li key={person.name} className="team__item">
          <a
            className="team__person"
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${person.name}, ${person.role}, ${person.company}. LinkedIn profile, opens in a new tab`}
          >
            <span className="team__photo">
              <img
                className="team__img"
                src={person.photo}
                alt={person.name}
                width={PHOTO_SIZE}
                height={PHOTO_SIZE}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="team__text">
              <span className="team__name">{person.name}</span>
              <span className="team__role">{keepTogether(person.role)}</span>
              <span className="team__company">
                <span className="team__dot" style={{ backgroundColor: companyColor[person.company] }} />
                {person.company}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Team() {
  return (
    <section id="team" className="section team">
      <div className="wrap">
        <div className="section-head">
          <h2 className="t-display-2">{teamCopy.title}</h2>
          <p className="t-lead">{teamCopy.lead}</p>
        </div>
        <div className="team__groups">
          <div className="team__group">
            <h3 className="t-h3">Leadership</h3>
            <PersonGrid people={leadership} lead />
          </div>
          <div className="team__group">
            <h3 className="t-h3">Team</h3>
            <PersonGrid people={everyoneElse} />
          </div>
        </div>
      </div>
    </section>
  )
}
