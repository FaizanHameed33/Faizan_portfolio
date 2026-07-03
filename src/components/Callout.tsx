import AnimatedSection from "./AnimatedSection";
import Link from "next/link";

export default function Callout() {
  return (
    <section
      className="section-padding border-t border-border bg-muted/30"
      aria-labelledby="callout-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 via-card to-card p-8 md:p-12">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-widest text-accent">
                Available for work
              </p>
              <h2
                id="callout-heading"
                className="mt-3 font-heading text-2xl font-bold text-foreground md:text-3xl"
              >
                Currently accepting new projects
              </h2>
              <p className="mt-4 text-muted-foreground">
                Whether you need a full web application, a polished marketing
                site, or a custom business tool — I&apos;m open to freelance
                collaborations and long-term partnerships.
              </p>
              <Link
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Start a conversation
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
