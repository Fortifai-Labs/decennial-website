import type { CSSProperties } from 'react'
import {
  activePlatforms,
  capabilities,
  pillars,
  platformCopy,
  tacticalOperations,
} from '../../data/platform'
import { srcSetOf } from '../../data/site'
import './Platform.css'

function ExternalIcon() {
  return (
    <svg
      className="platform__company-icon"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 14 14 6" />
      <path d="M7.5 6H14v6.5" />
    </svg>
  )
}

export default function Platform() {
  return (
    <section id="platform" className="section platform">
      <div className="wrap">
        <div className="section-head">
          <h2 className="t-display-2">{platformCopy.title}</h2>
          <p className="t-lead">{platformCopy.lead}</p>
        </div>

        {/* Two halves on top, one base beneath that carries both. */}
        <div className="platform__structure">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="panel platform__pillar">
              <h3 className="t-h3 platform__panel-title">{pillar.title}</h3>
              <p className="t-body platform__panel-copy">{pillar.copy}</p>
            </article>
          ))}

          <article className="panel platform__base">
            <div className="platform__base-head">
              <h3 className="t-h3 platform__panel-title">{tacticalOperations.title}</h3>
              <p className="t-body platform__panel-copy">{tacticalOperations.copy}</p>
            </div>
            <ul className="platform__companies">
              {tacticalOperations.companies.map((company) => (
                <li key={company.name} className="platform__companies-item">
                  <a
                    className="platform__company"
                    href={company.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={
                      {
                        '--platform-surface': company.surface,
                        '--platform-accent': company.accent,
                      } as CSSProperties
                    }
                  >
                    <span className="platform__company-text">
                      <span className="t-h3 platform__company-name">{company.name}</span>
                      <span className="platform__company-copy">{company.copy}</span>
                    </span>
                    <ExternalIcon />
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="platform__block">
          <h3 className="t-h3">{platformCopy.capabilitiesTitle}</h3>
          <ul className="platform__chips">
            {capabilities.map((capability) => (
              <li key={capability} className="chip">
                {capability}
              </li>
            ))}
          </ul>
        </div>

        <div className="platform__block">
          <h3 className="t-h3">{platformCopy.activePlatformsTitle}</h3>
          <ul className="platform__actives">
            {activePlatforms.map((active) => (
              <li key={active.title} className="platform__active">
                <img
                  className="platform__active-photo"
                  src={active.photo.src}
                  srcSet={srcSetOf(active.photo)}
                  sizes="(min-width: 1200px) 540px, (min-width: 700px) 46vw, 92vw"
                  width={active.photo.width}
                  height={active.photo.height}
                  alt={active.photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="platform__active-caption">
                  <h4 className="t-h3 platform__active-title">{active.title}</h4>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
