import AnimatedSection from "./AnimatedSection";

const traits = [
  "full-stack",
  "MERN",
  "clean-architecture",
  "client-first",
  "ships-fast",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      aria-labelledby="about-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="container-max">
        <AnimatedSection>
          <h2 id="about-heading" className="section-title">
            Profile <span>/about</span>
          </h2>

          <div className="file-panel">
            <div className="file-head">
              <span className="fname">
                <span className="sq" />
                about.tsx
              </span>
              <span>client component</span>
            </div>
            <div className="file-body">
              <p className="jsx-line">
                <span className="jsx-tag">&lt;About</span>{" "}
                <span className="jsx-attr">focus</span>=
                <span className="jsx-str">&quot;full-stack&quot;</span>
                <span className="jsx-tag">&gt;</span>
              </p>

              <div className="about-copy">
                <p>
                  I&apos;m a <strong>full-stack software engineer</strong> with
                  a strong eye for design. I don&apos;t just write code — I
                  craft complete digital experiences that feel intentional,
                  fast, and professional.
                </p>
                <p>
                  My background spans end-to-end web &amp; mobile development
                  and freelance work for real clients. From{" "}
                  <strong>WhatsApp CRM platforms</strong> and{" "}
                  <strong>bank management systems</strong> to{" "}
                  <strong>AI accessibility tools</strong> and restaurant
                  websites, I deliver solutions that solve actual business
                  problems.
                </p>
                <p>
                  I care about clean architecture, thoughtful UX, and shipping
                  projects that clients are proud to show off. If you need
                  someone who can handle both the frontend polish and the
                  backend logic, let&apos;s talk.
                </p>
              </div>

              <div className="badges">
                {traits.map((trait) => (
                  <span key={trait} className="badge">
                    {trait}
                  </span>
                ))}
              </div>

              <p className="jsx-line">
                <span className="jsx-tag">&lt;/About&gt;</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
