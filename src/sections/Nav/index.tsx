import { useEffect, useRef, useState } from 'react'
import { contactLink, investorPortal, logo, logoOnLight, navLinks } from '../../data/site'
import './Nav.css'

const MENU_ID = 'nav-menu'
/** Past this many pixels of scroll the bar turns white, with ink links and the dark logo. */
const SCROLL_THRESHOLD = 24
/** The menu only exists under this width; it closes itself when the viewport grows past it. */
const DESKTOP_QUERY = '(min-width: 900px)'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onChange = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  // While the menu is open it behaves as a modal: page scroll is locked, everything outside
  // the header is inert, focus moves into the menu, Esc closes it and Tab stays inside.
  // The keys are heard on the document, so they still work after a tap on an empty part
  // of the panel has dropped focus to the body. On close, focus returns to the menu button.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) toggleRef.current?.focus({ preventScroll: true })
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const header = headerRef.current
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'

    const outside = Array.from(header?.parentElement?.children ?? []).filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node !== header && !node.inert,
    )
    outside.forEach((node) => {
      node.inert = true
    })

    menuRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab' || !header) return
      const items = Array.from(header.querySelectorAll<HTMLElement>('a[href]:not(.nav__skip), button')).filter(
        (item) => item.getClientRects().length > 0,
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement
      const inside = current instanceof HTMLElement && items.includes(current)
      if (event.shiftKey && (!inside || current === first)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (!inside || current === last)) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      outside.forEach((node) => {
        node.inert = false
      })
      root.style.overflow = previous
    }
  }, [open])

  const close = () => setOpen(false)
  // Over the hero photo the bar is transparent and reads white. Scrolled, or with the menu open, it sits on white.
  const onDark = !scrolled && !open
  const className = ['nav', onDark && 'on-dark', scrolled && 'nav--scrolled', open && 'nav--open']
    .filter(Boolean)
    .join(' ')

  return (
    <header id="nav" ref={headerRef} className={className}>
      <a className="btn btn--gold nav__skip" href="#main">
        Skip to content
      </a>
      <div className="nav__bar">
        <div className="wrap nav__inner">
          <a href="#top" className="nav__logo" onClick={close}>
            {/* Both files are in the page from the start, so the swap on scroll never flashes. */}
            <img
              className="nav__logo-img nav__logo-img--white"
              src={logo.src}
              width={logo.width}
              height={logo.height}
              alt={onDark ? logo.alt : ''}
            />
            <img
              className="nav__logo-img nav__logo-img--dark"
              src={logoOnLight.src}
              width={logoOnLight.width}
              height={logoOnLight.height}
              alt={onDark ? '' : logoOnLight.alt}
            />
          </a>
          <nav className="nav__primary" aria-label="Primary">
            <ul className="nav__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="nav__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__actions">
            <a
              className="btn btn--ghost nav__btn"
              href={investorPortal.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {investorPortal.label}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--gold nav__btn" href={contactLink.href}>
              {contactLink.label}
            </a>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              className="nav__toggle-icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div id={MENU_ID} ref={menuRef} className="nav__menu" hidden={!open}>
        <div className="wrap nav__menu-inner">
          <nav aria-label="Menu">
            <ul className="nav__menu-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="t-display-2 nav__menu-link" href={link.href} onClick={close}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__menu-actions">
            <a className="btn btn--gold" href={contactLink.href} onClick={close}>
              {contactLink.label}
            </a>
            <a
              className="btn btn--ghost"
              href={investorPortal.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              {investorPortal.label}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
