import { reachCopy, reachFigures } from '../../data/reach'
import Globe from './Globe'
import './Reach.css'

export default function Reach() {
  return (
    <section id="reach" className="section reach on-dark">
      <div className="wrap reach__grid">
        <div className="reach__text">
          <div className="section-head">
            <h2 className="t-display-2">{reachCopy.title}</h2>
            <p className="t-lead">{reachCopy.lead}</p>
          </div>
          <ul className="reach__figures">
            {reachFigures.map((figure) => (
              <li key={figure.label} className="reach__figure">
                <p className="t-num reach__value">{figure.value}</p>
                <p className="reach__label">{figure.label}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="reach__visual">
          <Globe />
        </div>
      </div>
    </section>
  )
}
