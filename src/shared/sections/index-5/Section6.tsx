import RevealText from "@/shared/effects/RevealText";
import { EXPERIENCE, PROFILE } from "@/data/profile";
import { CtaButton, Eyebrow } from "./parts";

// Home 5 Section 6 - Experience and leadership

export default function Section6() {
  return (
    <section id="experience" className="block-journey pt-120 pb-120 bg-neutral-900 changeless">
      <div className="container">
        <div className="row gy-5 gx-lg-5">
          <div className="col-lg-4">
            <Eyebrow className="text-white">Experience</Eyebrow>
            <h2 className="text-white reveal-text">
              <RevealText>Where I&apos;ve worked</RevealText>
            </h2>
            <p className="pf-muted-light fz-font-lg mb-30">
              Internships in AI research, production web and AI commerce, plus software and events for my university.
            </p>
            <CtaButton href={PROFILE.cv} newTab pieceClass="bg-neutral-700">
              View Full CV
            </CtaButton>
          </div>
          <div className="col-lg-8">
            <ul className="journey-list" role="list">
              {EXPERIENCE.map((item) => (
                <li key={item.company} className="journey-list__item pf-journey-item">
                  <span className="journey-list__date">{item.date}</span>
                  <div>
                    <h3 className="journey-list__title">{item.title}</h3>
                    <p className="text-white mb-15">{item.company}</p>
                    <ul className="pf-points pf-points--light mb-0">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
