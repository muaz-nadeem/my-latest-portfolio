import { NAV_LINKS, PROFILE } from "@/data/profile";

type Props = { open: boolean; onClose: () => void };

/** Side menu for the personal portfolio (Home 5). */
export default function PortfolioSideBar({ open, onClose }: Props) {
  return (
    <>
      <div className={`body-overlay sidebar-overlay ${open ? "apply" : ""}`} aria-hidden="true" onClick={onClose} />
      <div className="at-offcanvas-area" inert={!open}>
        <div className={`at-offcanvas ${open ? "opened" : ""}`}>
          <div className="at-offcanvas-top d-flex align-items-center justify-content-between">
            <span className="pf-logo">{PROFILE.name}</span>
            <div className="at-offcanvas-close-btn">
              <button type="button" className="close-btn" aria-label="Close menu" onClick={onClose}>
                <svg width="37" height="38" viewBox="0 0 37 38" fill="none" aria-hidden="true">
                  <path d="M9.2 9.8L27.5 28.1M27.5 9.8L9.2 28.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <nav className="pf-side-nav" aria-label="Page sections">
            {NAV_LINKS.map((item) => (
              <a key={item.id} href={`/#${item.id}`} data-scroll-to="">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="at-offcanvas-contact">
            <h5 className="at-offcanvas-title sm">Get in touch</h5>
            <ul>
              <li><a className="fz-font-lg" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
              <li><a className="fz-font-lg" href={PROFILE.phoneHref}>{PROFILE.phone}</a></li>
            </ul>
          </div>

          <div className="pf-links">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer">CV</a>
          </div>
        </div>
      </div>
    </>
  );
}
