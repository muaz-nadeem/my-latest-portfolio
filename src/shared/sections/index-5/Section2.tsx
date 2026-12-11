import RevealText from "@/shared/effects/RevealText";
import { EDUCATION, PROFILE, SKILLS, WHAT_I_BUILD } from "@/data/profile";
import { CtaButton, Eyebrow } from "./parts";

// Home 5 Section 2 - About, education and skills

export default function Section2() {
  return (
    <div className="bg-neutral-50">
      <div className="container-2200">
        <section id="about" className="pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix bg-neutral-100">
          <div className="container">
            <div className="row pb-60 g-3">
              <div className="col-xxl-2 col-lg-2">
                <Eyebrow>About me</Eyebrow>
              </div>
              <div className="col-xxl-9 col-lg-10">
                <h2 className="pf-statement reveal-text">
                  <RevealText>{PROFILE.about}</RevealText>
                </h2>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-xxl-4 col-lg-5">
                <div className="d-flex flex-column gap-3 h-100">
                  <div className="pf-card pf-card--dark">
                    <span className="pf-card__meta">{EDUCATION.dates}</span>
                    <div>
                      <h3 className="pf-card__title">{EDUCATION.degree}</h3>
                      <p className="mb-30">{EDUCATION.school}</p>
                      <CtaButton href="#contact" className="at-btn-group-transparent">
                        Let&apos;s talk
                      </CtaButton>
                    </div>
                  </div>
                  <div className="pf-card flex-grow-1">
                    <h3 className="pf-card__title mb-15">What I build</h3>
                    <ul className="list-unstyled mb-0">
                      {WHAT_I_BUILD.map((item) => (
                        <li key={item} className="sec-2-home-5__list-item">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xxl-8 col-lg-7">
                <div className="row g-3 h-100">
                  {SKILLS.map((group) => (
                    <div key={group.title} className="col-md-6">
                      <div className="pf-card h-100">
                        <h3 className="pf-card__title">{group.title}</h3>
                        <ul className="pf-tags">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
