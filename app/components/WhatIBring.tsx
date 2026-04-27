"use client";

import AnimatedSection from "./AnimatedSection";

export default function WhatIBring() {
  const items = [
    {
      icon: "📊",
      title: "Decision Support",
      desc: "I build dashboards and reports that help leaders make informed decisions, not just see numbers.",
    },
    {
      icon: "🧠",
      title: "Business Thinking",
      desc: "Every analysis starts with a business question. I focus on outcomes, not just outputs.",
    },
    {
      icon: "📖",
      title: "Data Storytelling",
      desc: "I translate complex datasets into clear narratives that non-technical stakeholders can act on.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
              Value Proposition
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)]">
              What I Bring to Your Team
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div className="group p-8 rounded-2xl bg-card-bg border border-card-border hover:border-accent/30 transition-all duration-300 h-full">
                <div className="text-3xl mb-5">{item.icon}</div>
                <h3 className="text-lg font-semibold mb-3 font-[family-name:var(--font-sora)]">
                  {item.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
