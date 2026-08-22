import { skillCategories } from "@/data/skills";
import AnimatedSection from "./AnimatedSection";

export default function Stack() {
  return (
    <section
      id="stack"
      className="section-padding"
      aria-labelledby="stack-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="container-max">
        <AnimatedSection>
          <h2 id="stack-heading" className="section-title">
            Tech stack <span>/stack</span>
          </h2>

          <div className="file-panel">
            <div className="file-head">
              <span className="fname">
                <span className="sq" />
                stack.json
              </span>
              <span>{skillCategories.length} categories</span>
            </div>
            <div className="file-body">
              <span className="stack-punc">{"{"}</span>
              <div className="stack-grid">
                {skillCategories.map((category) => (
                  <div key={category.title} className="stack-group">
                    <div className="key">
                      &quot;{category.title.toLowerCase()}&quot;:{" "}
                      <span className="stack-punc">[</span>
                    </div>
                    <div className="stack-items">
                      {category.skills.map((skill) => (
                        <span key={skill} className="stack-item">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <span className="stack-punc">{"}"}</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
