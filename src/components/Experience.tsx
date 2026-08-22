import { experience } from "@/data/experience";
import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-border"
      aria-labelledby="experience-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="eyebrow mb-3">Experience</p>
          <h2
            id="experience-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Where I&apos;ve been
          </h2>
        </AnimatedSection>

        <ol className="mt-12 space-y-10 border-l border-border pl-8">
          {experience.map((entry, index) => (
            <AnimatedSection key={entry.role} delay={index * 0.1}>
              <li className="relative">
                <span
                  className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {entry.time}
                  </span>
                  <span className="rounded-full bg-accent-dim px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    {entry.tag}
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                  {entry.role}
                </h3>
                {entry.org && (
                  <p className="mt-0.5 font-mono text-sm text-amber">
                    {entry.org}
                  </p>
                )}
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {entry.description}
                </p>
              </li>
            </AnimatedSection>
          ))}
        </ol>
      </div>
    </section>
  );
}
