import RevealText from "@/shared/effects/RevealText";
import { ACHIEVEMENTS } from "@/data/profile";
import { Eyebrow } from "./parts";

// Home 5 Section 9 - Competition results

export default function Section9() {
  return (
    <section id="achievements" className="bg-neutral-50 pt-120 pb-100">
      <div className="container">
        <Eyebrow>Achievements</Eyebrow>
        <h2 className="reveal-text mb-0 pb-50">
          <RevealText>Tested in competition</RevealText>
        </h2>
        <ul className="pf-awards">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.title}>
              <strong>{item.place}</strong>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
