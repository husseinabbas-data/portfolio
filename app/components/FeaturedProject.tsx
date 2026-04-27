"use client";

import AnimatedSection from "./AnimatedSection";

export default function FeaturedProject() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="relative rounded-2xl border border-accent/20 bg-gradient-to-br from-card-bg to-accent/5 p-8 md:p-12 overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent-light text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-light" />
                FEATURED PROJECT
              </div>

              <h2 className="text-2xl md:text-4xl font-bold font-[family-name:var(--font-sora)] mb-4">
                Supply Chain Financial Optimization
              </h2>

              <p className="text-muted max-w-2xl mb-8 leading-relaxed">
                An end-to-end analytics project that uncovered structural cost
                inefficiencies in a supply chain, leading to data-driven
                recommendations that shifted the company&apos;s cost strategy.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    label: "Problem",
                    text: "Rising operational costs with no clear root cause identified by management.",
                  },
                  {
                    label: "Approach",
                    text: "Built ETL pipeline with Python & SQL, created cost optimization model with Power BI.",
                  },
                  {
                    label: "Key Insight",
                    text: "Pareto analysis revealed cost issues were structural (80/20), not operational.",
                  },
                  {
                    label: "Outcome",
                    text: "Delivered actionable recommendations that redirected the cost reduction strategy.",
                  },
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
                {["Python", "SQL", "Power BI", "ETL", "Pareto Analysis"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 text-muted border border-white/5"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
