import { projects } from "@/data/projects";
import AnimatedSection from "./AnimatedSection";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-padding"
      aria-labelledby="projects-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="container-max">
        <AnimatedSection>
          <h2 id="projects-heading" className="section-title">
            Client work <span>/projects</span>
          </h2>

          <div className="file-panel">
            <div className="file-head">
              <span className="fname">
                <span className="sq" />
                projects/
              </span>
              <span>{projects.length} items</span>
            </div>
            <div className="file-body">
              <div className="dir-list">
                {projects.map((project) => (
                  <div key={project.id} className="dir-item">
                    <div>
                      <div className="dir-name">
                        <span className="icn">▸</span>
                        {project.title}
                      </div>
                      <p className="dir-desc">{project.description}</p>
                      <div className="dir-tags">
                        {project.tech.map((tag) => (
                          <span key={tag} className="dir-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="dir-links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            aria-label={`View live demo of ${project.title}`}
                          >
                            live_demo →
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            aria-label={`View ${project.title} source on GitHub`}
                          >
                            source →
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="dir-meta">
                      {project.featured ? "★ featured" : "client project"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
