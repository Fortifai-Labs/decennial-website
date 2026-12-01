import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { journey, journeyCopy } from '../../data/journey'
import { srcSetOf } from '../../data/site'
import './Journey.css'

const last = journey.length - 1
const TRACK_ID = 'journey-track'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function Journey() {
  const trackRef = useRef<HTMLOListElement>(null)
  const cardRefs = useRef<(HTMLLIElement | null)[]>([])
  const yearsRef = useRef<HTMLDivElement>(null)
  // While a button or key press is scrolling the track, the pressed year stays active
  // and the observer does not walk the highlight through the years in between.
  const steering = useRef(false)
  const settleTimer = useRef<number | undefined>(undefined)
  const [active, setActive] = useState(0)
  // Read out when a button or key changes the year. A swipe does not announce.
  const [announcement, setAnnouncement] = useState('')

  // Where the track has to be scrolled for a card to sit on the wrap's left edge:
  // its distance from the first card, which rests there at scroll 0.
  const offsetOf = useCallback((index: number) => {
    const first = cardRefs.current[0]
    const card = cardRefs.current[index]
    if (!first || !card) return 0
    return card.offsetLeft - first.offsetLeft
  }, [])

  // The card the track is resting on: the one nearest the left edge, or the last at the end of the scroll.
  const nearest = useCallback(() => {
    const track = trackRef.current
    if (!track) return 0
    const max = track.scrollWidth - track.clientWidth
    if (max > 0 && track.scrollLeft >= max - 2) return last
    let best = 0
    let bestDistance = Infinity
    for (let i = 0; i <= last; i += 1) {
      const distance = Math.abs(offsetOf(i) - track.scrollLeft)
      if (distance < bestDistance) {
        best = i
        bestDistance = distance
      }
    }
    return best
  }, [offsetOf])

  const settleSoon = useCallback(() => {
    window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(() => {
      steering.current = false
      setActive(nearest())
    }, 160)
  }, [nearest])

  const goTo = useCallback(
    (index: number, instant = false) => {
      const track = trackRef.current
      if (!track) return
      const target = Math.min(last, Math.max(0, index))
      steering.current = true
      setActive(target)
      if (!instant) setAnnouncement(`${journey[target].year}: ${journey[target].title}`)
      // scrollTo on the track only: the page itself never moves.
      track.scrollTo({ left: offsetOf(target), behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth' })
      settleSoon()
    },
    [offsetOf, settleSoon],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      () => {
        if (!steering.current) setActive(nearest())
      },
      { root: track, threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    cardRefs.current.forEach((card) => card && observer.observe(card))

    const onScroll = () => {
      if (steering.current) settleSoon()
    }
    // Where the browser has it, scrollend names the card a swipe came to rest on.
    const onScrollEnd = () => {
      if (!steering.current) setActive(nearest())
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('scrollend', onScrollEnd)

    // DEV only: /?only=journey&year=2023 opens on that card, for screenshots.
    let devFrame = 0
    if (import.meta.env.DEV) {
      const year = Number(new URLSearchParams(window.location.search).get('year'))
      const index = journey.findIndex((entry) => entry.year === year)
      if (index > 0) devFrame = window.requestAnimationFrame(() => goTo(index, true))
    }

    return () => {
      window.cancelAnimationFrame(devFrame)
      observer.disconnect()
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('scrollend', onScrollEnd)
      window.clearTimeout(settleTimer.current)
    }
  }, [goTo, nearest, settleSoon])

  // On phones the year row scrolls sideways: keep the active year inside it.
  // scrollTo on the row only, so the page never moves.
  useEffect(() => {
    const years = yearsRef.current
    const button = years?.children[active] as HTMLElement | undefined
    if (!years || !button || years.scrollWidth <= years.clientWidth) return
    const room = (years.clientWidth - button.offsetWidth) / 2
    const left = button.offsetLeft - years.offsetLeft - room
    years.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [active])

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const moves: Record<string, number> = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    goTo(moves[event.key])
  }

  const atStart = active === 0
  const atEnd = active === last

  return (
    <section id="journey" className="section journey">
      <div className="wrap">
        <div className="section-head">
          <h2 className="t-display-2">{journeyCopy.title}</h2>
          <p className="t-lead">{journeyCopy.lead}</p>
        </div>

        <div className="journey__controls">
          <div ref={yearsRef} className="journey__years" role="group" aria-label="Choose a year">
            {journey.map((entry, index) => (
              <button
                key={entry.year}
                type="button"
                className="journey__year"
                aria-controls={TRACK_ID}
                aria-current={index === active ? 'true' : undefined}
                onClick={() => goTo(index)}
              >
                {entry.year}
              </button>
            ))}
          </div>

          <div className="journey__arrows">
            <button
              type="button"
              className="journey__arrow"
              aria-label="Previous year"
              aria-controls={TRACK_ID}
              aria-disabled={atStart}
              onClick={() => !atStart && goTo(active - 1)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                <path d="M14.5 5.5 8 12l6.5 6.5" />
              </svg>
            </button>
            <button
              type="button"
              className="journey__arrow"
              aria-label="Next year"
              aria-controls={TRACK_ID}
              aria-disabled={atEnd}
              onClick={() => !atEnd && goTo(active + 1)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                <path d="M9.5 5.5 16 12l-6.5 6.5" />
              </svg>
            </button>
          </div>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {announcement}
        </p>
      </div>

      <ol
        ref={trackRef}
        id={TRACK_ID}
        className="journey__track"
        tabIndex={0}
        aria-label="Our journey year by year. Use the left and right arrow keys to move between years."
        onKeyDown={onKeyDown}
      >
        {journey.map((entry, index) => (
          <li
            key={entry.year}
            ref={(node) => {
              cardRefs.current[index] = node
            }}
            className="journey__card panel"
            data-active={index === active ? '' : undefined}
            onClick={() => index !== active && goTo(index)}
          >
            <div className={`journey__media journey__media--${entry.fit}`}>
              <img
                className="journey__photo"
                src={entry.photo.src}
                srcSet={srcSetOf(entry.photo)}
                sizes={entry.photo.small ? '(min-width: 900px) 440px, 86vw' : undefined}
                width={entry.photo.width}
                height={entry.photo.height}
                alt={entry.photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>
            <div className="journey__text">
              <p className="journey__numeral t-num">{entry.year}</p>
              <h3 className="journey__title t-h3">{entry.title}</h3>
              <p className="journey__copy t-body">{entry.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
