import RevealText from "@/shared/effects/RevealText";
import { MORE_PROJECTS, PROFILE, PROJECTS, type Project } from "@/data/profile";
import { ArrowUpRight, CtaButton, Eyebrow } from "./parts";

// Home 5 Section 4 - Selected projects

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="pf-project">
      <div className="pf-project__media">
        <img src={project.image} alt={project.imageAlt} width={1200} height={800} loading="lazy" />
      </div>
      <div className="pf-project__body">
        <div className="pf-project__head">
          <div>
            <h3 className="pf-project__title">{project.title}</h3>
            <p className="neutral-500 mb-0">{project.subtitle}</p>
          </div>
          <div className="pf-project__highlight">
            <strong>{project.highlight.value}</strong>
            <span>{project.highlight.label}</span>
          </div>
        </div>
        <ul className="pf-points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ul className="pf-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="pf-links mt-auto">
            {project.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: ${link.label}`}>
                {link.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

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
          </div>
        </section>
      </div>
    </div>
  );
}
