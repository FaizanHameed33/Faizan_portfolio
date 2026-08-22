import { siteConfig } from "@/data/site";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding"
      aria-labelledby="contact-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="container-max">
        <AnimatedSection>
          <h2 id="contact-heading" className="section-title">
            Get in touch <span>/contact</span>
          </h2>

          <div className="file-panel contact-panel">
            <div className="file-head">
              <span className="fname">
                <span className="sq" />
                contact.sh
              </span>
              <span>executable</span>
            </div>
            <div className="file-body">
              <p className="term-line">
                <span className="prompt">➜</span>{" "}
                <span className="cmd">~ ./contact.sh --new-project</span>
              </p>

              <p className="contact-lead">
                Have a project in mind? <strong>Send a message</strong> and
                I&apos;ll get back to you within 24 hours — freelance work,
                full-time opportunities, and everything in between.
              </p>

              <div className="contact-row">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="btn btn-primary"
                >
                  Email Me →
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  LinkedIn
                </a>
                <a
                  href={siteConfig.resumeUrl}
                  download
                  className="btn btn-secondary"
                >
                  Resume
                </a>
              </div>

              <div className="note">
                <b>note:</b> mention your timeline and budget — it helps me
                respond with the most relevant info.
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
