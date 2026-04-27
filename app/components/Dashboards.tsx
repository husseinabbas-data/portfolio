"use client";

import AnimatedSection from "./AnimatedSection";

export default function Dashboards() {
  const dashboards = [
    {
      title: "Financial Performance Dashboard",
      desc: "Executive-level dashboard tracking revenue, expenses, and profitability across business units with drill-down capabilities.",
      tool: "Power BI",
    },
    {
      title: "Supply Chain Cost Monitor",
      desc: "Real-time cost tracking dashboard with Pareto analysis and trend visualization for supply chain optimization.",
      tool: "Power BI",
    },
    {
      title: "Credit Risk Portfolio Overview",
      desc: "Risk assessment dashboard for SME portfolio management with risk scoring and exposure analysis.",
      tool: "Power BI",
    },
  ];

  return (
    <section id="dashboards" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
              Dashboards
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)]">
              Interactive Dashboards
            </h2>
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Dashboards built for decision-makers — designed for clarity, not
              complexity.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {dashboards.map((d, i) => (
            <AnimatedSection key={d.title} delay={i * 0.1}>
              <div className="group rounded-2xl border border-card-border bg-card-bg overflow-hidden hover:border-accent/30 transition-all duration-300 h-full flex flex-col">
                {/* Placeholder preview */}
                <div className="aspect-video bg-gradient-to-br from-accent/5 to-purple-500/5 flex items-center justify-center border-b border-card-border">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📊</div>
                    <span className="text-xs text-muted">{d.tool}</span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-semibold mb-2 font-[family-name:var(--font-sora)]">
                    {d.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {d.desc}
                  </p>
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1 text-xs text-accent-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-light" />
                      {d.tool}
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
