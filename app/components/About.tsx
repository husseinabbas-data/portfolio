"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-16 items-start">
            {/* Left */}
            <div>
              <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
                About Me
              </p>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)] leading-tight">
                Business-First
                <br />
                <span className="text-muted">Analyst</span>
              </h2>
            </div>

            {/* Right */}
            <div className="space-y-5 text-muted leading-relaxed">
              <p>
                I&apos;m EL-HUSSEIN MUSTAFA &mdash; a Financial Data Analyst with
                hands-on experience in supply chain analytics, credit risk
                analysis, and business intelligence. I don&apos;t just analyze
                data; I translate it into decisions that drive business results.
              </p>
              <p>
                My background spans financial reporting for 50+ SME clients per
                quarter, building management dashboards from scratch, and
                automating workflows that eliminated reporting errors. I&apos;ve
                designed data systems that serve as a single source of truth for
                entire organizations.
              </p>
              <p>
                What sets me apart is my ability to understand the business
                context behind the numbers. Whether it&apos;s identifying risk
                patterns in a credit portfolio or uncovering structural cost
                issues in a supply chain &mdash; I focus on what the data means
                for the business, not just what it shows.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "Supply Chain Analytics",
                  "Credit Risk Analysis",
                  "Financial Reporting",
                  "Business Intelligence",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-light" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 shadow-lg shadow-accent/20"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
