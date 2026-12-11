import type { Project } from "@/data/profile";
import { ArrowUpRight } from "./parts";

export default function ProjectCard({ project }: { project: Project }) {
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
