"use client";

import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    title: "HR Attrition Analysis",
    problem:
      "High employee turnover was impacting productivity and increasing recruitment costs, but HR lacked visibility into the root causes.",
    approach:
      "Performed exploratory data analysis with correlation analysis and outlier detection to identify key turnover drivers across departments.",
    insight:
      "Specific combinations of overtime hours, tenure, and satisfaction scores were the strongest predictors of attrition — not compensation alone.",
    outcome:
      "Delivered targeted, actionable recommendations to HR for retention strategies focused on high-risk employee segments.",
    tags: ["Python", "EDA", "Correlation Analysis", "HR Analytics"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
              Portfolio
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)]">
              Projects &amp; Case Studies
            </h2>
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Each project is framed around a business problem and the decisions
              it supports.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid gap-8">
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.1}>
              <div className="group rounded-2xl border border-card-border bg-card-bg p-8 md:p-10 hover:border-accent/30 transition-all duration-300">
                <h3 className="text-xl md:text-2xl font-bold font-[family-name:var(--font-sora)] mb-6">
                  {project.title}
                </h3>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Problem", text: project.problem },
                    { label: "Approach", text: project.approach },
                    { label: "Key Insight", text: project.insight },
                    { label: "Business Outcome", text: project.outcome },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-accent-light font-semibold uppercase tracking-wider mb-2">
                        {item.label}
                      </p>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 text-muted border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
