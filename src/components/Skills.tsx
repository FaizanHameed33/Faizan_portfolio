import { skillCategories } from "@/data/skills";
import AnimatedSection from "./AnimatedSection";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding border-t border-border bg-muted/30"
      aria-labelledby="skills-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Tech stack &amp; tools
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Technologies I use to build production-ready applications — from
            pixel-perfect interfaces to robust backend systems.
          </p>
        </AnimatedSection>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {skillCategories.map((category, index) => (
            <AnimatedSection key={category.title} delay={index * 0.1}>
              <div className="rounded-2xl border border-border bg-card p-6 h-full">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2" role="list">
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-foreground transition-colors hover:border-accent/40 hover:text-accent">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
