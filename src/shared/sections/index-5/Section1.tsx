import { PROFILE } from "@/data/profile";
import { CtaButton } from "./parts";

// Home 5 Section 1 - Hero

const DIAMOND_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
    <path
      d="M19.3621 35.41C20.3107 28.6345 20.785 25.2468 23.0159 23.0158C25.2469 20.7848 28.6347 20.3105 35.4102 19.362L37.9991 18.9995L35.4102 18.6371C28.6347 17.6885 25.2469 17.2142 23.0159 14.9832C20.785 12.7522 20.3107 9.36449 19.3621 2.58901L18.9996 -4.5973e-05L18.6372 2.58898C17.6886 9.36447 17.2143 12.7522 14.9833 14.9832C12.7524 17.2142 9.36462 17.6885 2.58913 18.637L0 18.9995L2.58912 19.362C9.36461 20.3106 12.7524 20.7848 14.9833 23.0158C17.2143 25.2468 17.6886 28.6345 18.6372 35.41L18.9996 37.9991L19.3621 35.41Z"
      fill="currentColor"
    />
  </svg>
);

export default function Section1() {
  return (
    <section className="pf-hero bg-neutral-50 fix">
      <div className="container-2200 p-relative z-0">
        <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-n1 opacity-10" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              className={
                i === 3
                  ? "position-relative h-100 border-r border-dark/01 md:border-none"
                  : "position-relative h-100 overflow-hidden d-md-block border-dark/01"
              }
            />
          ))}
        </div>

        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-6 order-3 order-lg-1 z-index-2 pf-hero__side">
              <span className="category-tag mb-20">
                <span className="dot" />
                {PROFILE.availability}
              </span>
              <p className="fz-18 neutral-900 fw-600 mb-30">{PROFILE.tagline}</p>
              <div className="pf-links">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={`mailto:${PROFILE.email}`}>Email</a>
              </div>
            </div>

            <div className="col-lg-5 mx-lg-auto order-1 order-lg-2 z-index-1">
              <div className="pf-hero__figure">
                <div className="pf-hero__name" aria-hidden="true">
                  <span>{PROFILE.firstName}</span>
                  <span>{PROFILE.name.replace(PROFILE.firstName, "").trim()}</span>
                </div>
                <img src={PROFILE.portrait} alt={PROFILE.name} width={1064} height={1598} fetchPriority="high" />
              </div>
            </div>

            <div className="col-lg-3 col-md-6 order-2 order-lg-3 z-index-2 pf-hero__side">
              <div className="icon mb-30 neutral-900 d-none d-lg-block">{DIAMOND_ICON}</div>
              <h1 className="pf-hero__title">I&apos;m {PROFILE.name}</h1>
              <p className="fz-lg neutral-900 fw-500 mb-30">{PROFILE.summary}</p>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <CtaButton href="#projects">View My Work</CtaButton>
                <a className="pf-text-link" href={PROFILE.cv} target="_blank" rel="noopener noreferrer">
                  View CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
