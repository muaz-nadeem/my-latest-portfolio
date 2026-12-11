import { Link } from "react-router-dom";
import { PROFILE, PROJECT_GROUPS, PROJECTS, type ShortProject } from "@/data/profile";
import PageMeta from "@/seo/PageMeta";
import ProjectCard from "@/shared/sections/index-5/ProjectCard";
import { ArrowUpRight, CtaButton } from "@/shared/sections/index-5/parts";

const TOTAL = PROJECTS.length + PROJECT_GROUPS.reduce((sum, group) => sum + group.projects.length, 0);

function ShortProjectCard({ project }: { project: ShortProject }) {
  return (
    <article className="pf-short">
      <div>
        <h3 className="pf-short__title">{project.title}</h3>
        {project.note && <span className="pf-short__note">{project.note}</span>}
      </div>
      <p className="mb-0">{project.desc}</p>
      <ul className="pf-tags">
        {project.stack.split(", ").map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {project.href && (
        <div className="pf-links mt-auto">
          <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: Code`}>
            Code <ArrowUpRight />
          </a>
        </div>
      )}
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="bg-neutral-0 pf-all pb-100">
      <PageMeta title={`All projects | ${PROFILE.name}`} />
      <div className="container">
        <Link to="/#projects" className="pf-text-link mb-20">Back to homepage</Link>
        <div className="row g-4 align-items-end pb-60">
          <div className="col-lg-8">
            <h1 className="pf-all__title">All projects</h1>
            <p className="pf-all__intro fz-font-lg neutral-500 mb-0">
              {TOTAL} projects, from LLM agents and computer vision to full stack apps and cloud deployment.
            </p>
          </div>
          <div className="col-lg-4 d-flex justify-content-lg-end">
            <CtaButton href={PROFILE.github} newTab>
              Explore GitHub
            </CtaButton>
          </div>
        </div>

        <section aria-labelledby="featured">
          <h2 id="featured" className="pf-card__title mb-20">Featured</h2>
          <div className="row g-4">
            {PROJECTS.map((project) => (
              <div key={project.title} className="col-lg-6">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>

        {PROJECT_GROUPS.map((group) => (
          <section key={group.title} className="pt-60">
            <h2 className="pf-card__title mb-20">{group.title}</h2>
            <div className="row g-4">
              {group.projects.map((project) => (
                <div key={project.title} className={`col-md-6 ${group.projects.length % 3 === 0 ? "col-xl-4" : "col-xl-3"}`}>
                  <ShortProjectCard project={project} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
