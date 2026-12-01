import { hero } from '../../data/site'
import './Hero.css'

export default function Hero() {
  const { image, imageSmall } = hero

  return (
    <section id="top" className="hero on-dark">
      <div className="hero__media">
        <img
          className="hero__image"
          src={image.src}
          srcSet={`${imageSmall.src} ${imageSmall.width}w, ${image.src} ${image.width}w`}
          sizes="100vw"
          width={image.width}
          height={image.height}
          alt={image.alt}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="wrap hero__content">
        <h1 className="t-display-1 hero__title">{hero.title}</h1>
        <p className="t-lead hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <a className="btn btn--gold" href={hero.primary.href}>
            {hero.primary.label}
          </a>
          <a className="btn btn--ghost" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
    </section>
  )
}
