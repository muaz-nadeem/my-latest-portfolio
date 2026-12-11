import RevealText from "@/shared/effects/RevealText";
import { MORE_PROJECTS, PROFILE, PROJECTS } from "@/data/profile";
import { ArrowUpRight, CtaButton, Eyebrow } from "./parts";
import ProjectCard from "./ProjectCard";

// Home 5 Section 4 - Selected projects

export default function Section4() {
  return (
    <div className="bg-neutral-50 pt-20">
      <div className="container-2200">
        <section id="projects" className="pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
          <div className="container">
            <div className="row g-4 align-items-end pb-60">
              <div className="col-lg-7">
                <Eyebrow>Projects</Eyebrow>
                <h2 className="reveal-text mb-0">
                  <RevealText>Selected work</RevealText>
                </h2>
              </div>
              <div className="col-lg-5 d-flex justify-content-lg-end">
                <CtaButton href={PROFILE.github} newTab>
                  Explore GitHub
                </CtaButton>
              </div>
            </div>

            <div className="row g-4">
              {PROJECTS.map((project) => (
                <div key={project.title} className="col-lg-6">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            <h3 className="pf-card__title pt-60 mb-10">More projects</h3>
            <ul className="pf-more">
              {MORE_PROJECTS.map((project) => (
                <li key={project.title}>
                  <h4 className="pf-more__title">
                    {project.href ? (
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        {project.title} <ArrowUpRight />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h4>
                  <p className="mb-0">{project.desc}</p>
                  <span>{project.stack}</span>
                </li>
              ))}
            </ul>
            <CtaButton href="/projects" className="mt-30">
              View All Projects
            </CtaButton>
          </div>
        </section>
      </div>
    </div>
  );
}
