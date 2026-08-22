import { skillCategories } from "@/data/skills";
import AnimatedSection from "./AnimatedSection";

export default function Stack() {
  return (
    <section
      id="stack"
      className="section-padding border-t border-border bg-muted/30"
      aria-labelledby="stack-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="eyebrow mb-3">Tech Stack</p>
          <h2
            id="stack-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Tools I build with
          </h2>
        </AnimatedSection>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <AnimatedSection key={category.title} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber">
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
