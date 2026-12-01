import { footer, logo, type LinkItem } from '../../data/site'
import './Footer.css'

function ExternalIcon() {
  return (
    <svg
      className="footer__icon"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 3H3v10h10v-3" />
      <path d="M9 3h4v4" />
      <path d="M13 3 7.5 8.5" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      className="footer__icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

function FooterLink({ link, linkedin = false }: { link: LinkItem; linkedin?: boolean }) {
  if (!link.external) {
    return (
      <a className="footer__link" href={link.href}>
        {link.label}
      </a>
    )
  }
  return (
    <a className="footer__link" href={link.href} target="_blank" rel="noopener noreferrer">
      {linkedin && <LinkedInIcon />}
      {link.label}
      {!linkedin && <ExternalIcon />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

export default function Footer() {
  return (
    <footer id="footer" className="footer on-dark">
      <div className="wrap footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" className="footer__home">
              <img
                src={logo.src}
                width={logo.width}
                height={logo.height}
                alt={logo.alt}
                className="footer__logo"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="footer__line">{footer.line}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <div className="footer__group">
              <h2 className="t-small footer__heading">Companies</h2>
              <ul className="footer__list">
                {footer.companies.map((link) => (
                  <li key={link.href}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__group footer__group--site">
              <h2 className="t-small footer__heading">Site</h2>
              <ul className="footer__list">
                {footer.site.map((link) => (
                  <li key={link.href}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__group">
              <h2 className="t-small footer__heading">Connect</h2>
              <ul className="footer__list">
                <li>
                  <FooterLink link={footer.investorPortal} />
                </li>
                <li>
                  <FooterLink link={footer.linkedin} linkedin />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="t-small footer__legal">{footer.copyright(new Date().getFullYear())}</p>
      </div>
    </footer>
  )
}
