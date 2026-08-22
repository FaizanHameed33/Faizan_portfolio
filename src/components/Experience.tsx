import { experience } from "@/data/experience";
import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-labelledby="experience-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="container-max">
        <AnimatedSection>
          <h2 id="experience-heading" className="section-title">
            Timeline <span>/experience</span>
          </h2>

          <div className="file-panel">
            <div className="file-head">
              <span className="fname">
                <span className="sq" />
                experience.log
              </span>
              <span>{experience.length} entries</span>
            </div>
            <div className="file-body">
              {experience.map((entry) => (
                <div key={entry.role} className="log-entry">
                  <div className="log-time">
                    {entry.time}
                    <br />
                    <span className="tag">{entry.tag}</span>
                  </div>
                  <div>
                    <div className="log-role">{entry.role}</div>
                    <div className="log-org">{entry.org}</div>
                    <p className="log-desc">{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
