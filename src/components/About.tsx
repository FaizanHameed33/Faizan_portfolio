import AnimatedSection from "./AnimatedSection";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-border"
      aria-labelledby="about-heading"
    >
      <div className="container-max">
        <AnimatedSection>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            About
          </p>
          <h2
            id="about-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Building digital products that work — and look the part.
          </h2>
        </AnimatedSection>

        <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
          <AnimatedSection delay={0.1}>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                I&apos;m a full-stack developer with a strong eye for design. I
                don&apos;t just write code — I craft complete digital experiences
                that feel intentional, fast, and professional.
              </p>
              <p>
                My background spans end-to-end web development and freelance web
                design work for real clients. From WhatsApp CRM platforms and bank
                management systems to AI accessibility tools and restaurant
                websites, I deliver solutions that solve actual business problems.
              </p>
              <p>
                I care about clean architecture, thoughtful UX, and shipping
                projects that clients are proud to show off. If you need someone
                who can handle both the frontend polish and the backend logic,
                let&apos;s talk.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative aspect-square max-w-md mx-auto md:ml-auto overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src="/about/avatar.svg"
                alt="Developer portrait illustration"
                fill
                className="object-cover"
                priority={false}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"
                aria-hidden="true"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
