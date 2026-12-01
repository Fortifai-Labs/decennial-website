import type { CSSProperties } from 'react'
import { processCopy, steps } from '../../data/process'
import './Process.css'

export default function Process() {
  return (
    <section id="process" className="section process on-grey">
      <div className="wrap">
        <div className="section-head">
          <h2 className="t-display-2">{processCopy.title}</h2>
        </div>

        {/* The list is ordered, so the visible numerals are hidden from assistive tech. */}
        <ol className="process__steps">
          {steps.map((step) => (
            <li
              key={step.n}
              className="process__step"
              style={{ '--process-color': step.color } as CSSProperties}
            >
              <span className="t-num process__num" aria-hidden="true">
                {step.n}
              </span>
              <p className="t-h3 process__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
