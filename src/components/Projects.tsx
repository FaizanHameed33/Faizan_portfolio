import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import AnimatedSection from "./AnimatedSection";
import Image from "next/image";
import Link from "next/link";

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5",
        featured && "md:col-span-2 md:grid md:grid-cols-2"
      )}
    >
      <div
        className={cn(
          "relative aspect-video overflow-hidden bg-muted",
          featured && "md:aspect-auto md:min-h-full"
        )}
      >
        <Image
          src={project.image}
          alt={`${project.title} project screenshot`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" role="list">
          {project.tech.map((tag) => (
            <li key={tag}>
              <span className="text-xs font-medium text-accent">{tag}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
              aria-label={`View live demo of ${project.title}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
              Live Demo
            </Link>
          )}
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
              aria-label={`View ${project.title} on GitHub`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="section-padding border-t border-border"
      aria-labelledby="projects-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Client work &amp; delivered projects
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Real projects built for real clients — from concept to deployment.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured && (
            <AnimatedSection delay={0.1}>
              <ProjectCard project={featured} featured />
            </AnimatedSection>
          )}
          {rest.map((project, index) => (
            <AnimatedSection key={project.id} delay={0.1 + index * 0.05}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
