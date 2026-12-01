import { proofFigures } from '../../data/site'
import './Proof.css'

export default function Proof() {
  return (
    <section id="proof" className="proof" aria-label="Key figures">
      <div className="wrap">
        <dl className="proof__grid">
          {proofFigures.map((figure) => (
            <div key={figure.label} className="proof__item">
              <dt className="t-small proof__label">{figure.label}</dt>
              <dd className="t-num proof__value">{figure.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
