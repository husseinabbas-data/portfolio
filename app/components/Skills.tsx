"use client";

import AnimatedSection from "./AnimatedSection";

const categories = [
  {
    title: "Data Analysis",
    skills: [
      { name: "Python (Pandas, NumPy)", level: 90 },
      { name: "Exploratory Data Analysis", level: 85 },
      { name: "Statistical Analysis", level: 80 },
      { name: "Data Visualization", level: 85 },
    ],
  },
  {
    title: "Business Intelligence",
    skills: [
      { name: "Power BI (DAX, Reports)", level: 90 },
      { name: "Dashboard Design", level: 85 },
      { name: "Excel (Advanced, Power Query)", level: 90 },
      { name: "ETL Pipelines", level: 80 },
    ],
  },
  {
    title: "Programming & Databases",
    skills: [
      { name: "SQL (CTEs, Joins, Aggregations)", level: 85 },
      { name: "Python Scripting", level: 85 },
      { name: "Data Cleaning & Wrangling", level: 90 },
      { name: "Automation & Workflows", level: 80 },
    ],
  },
  {
    title: "Business Domain",
    skills: [
      { name: "Financial Analysis", level: 85 },
      { name: "Credit Risk Assessment", level: 80 },
      { name: "Supply Chain Analytics", level: 85 },
      { name: "SME Portfolio Management", level: 80 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
              Expertise
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)]">
              Skills &amp; Tools
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.title} delay={i * 0.1}>
              <div className="rounded-2xl border border-card-border bg-card-bg p-8 h-full">
                <h3 className="text-lg font-semibold mb-6 font-[family-name:var(--font-sora)]">
                  {cat.title}
                </h3>
                <div className="space-y-5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-foreground">{skill.name}</span>
                        <span className="text-muted text-xs">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Currently Learning */}
        <AnimatedSection delay={0.3}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 text-sm text-muted">
              <span className="text-accent-light">Currently exploring:</span>
              AI in Business Analytics
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
