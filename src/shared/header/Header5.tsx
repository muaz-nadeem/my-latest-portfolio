import { Link } from "react-router-dom";
import { NAV_LINKS, PROFILE } from "@/data/profile";

// Header for the personal portfolio (Home 5)

const MENU_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function Header5({ onOpenMenu }: { onOpenMenu?: () => void }) {
  return (
    <header>
      <div className="container-1136 at-header-spacing bg-neutral-0 rounded-4 mt-3 border-100 mx-xxl-auto mx-lg-3 mx-2 p-relative z-index-10">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between gap-3">
            <Link to="/" className="pf-logo">{PROFILE.name}</Link>
            <div className="at-main-menu d-none d-xl-block">
              <nav aria-label="Main">
                <ul>
                  {NAV_LINKS.map((item) => (
                    <li key={item.id}>
                      <a href={`/#${item.id}`} data-scroll-to="">
                        <span className="at-link-swap">
                          <span className="text-1">{item.label}</span>
                          <span className="text-2" aria-hidden="true">{item.label}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="d-flex align-items-center gap-3">
              <a className="pf-cv-btn" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
                View CV
              </a>
              <button type="button" className="pf-menu-btn d-xl-none" aria-label="Open menu" onClick={onOpenMenu}>
                {MENU_ICON}
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        id="header-sticky"
        type="button"
        className="hamburger-open-btn hamburger-sticky-menu"
        aria-label="Open menu"
        onClick={onOpenMenu}
      >
        <span>MENU</span>
        <span className="icon">{MENU_ICON}</span>
      </button>
    </header>
  );
}
