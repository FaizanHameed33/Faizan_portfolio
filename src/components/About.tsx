import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/data/site";
import AnimatedSection from "./AnimatedSection";

const allSkills = skillCategories.flatMap((category) => category.skills);

export default function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-border"
      aria-labelledby="about-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="eyebrow mb-3">About</p>
          <h2
            id="about-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Full-stack engineering, end to end.
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {siteConfig.bio}
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <ul className="mt-8 flex flex-wrap gap-2" role="list">
            {allSkills.map((skill) => (
              <li key={skill}>
                <span className="inline-block rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/40 hover:text-accent">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
}
