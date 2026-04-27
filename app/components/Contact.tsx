"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:husseinredabbas@outlook.com?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="py-28 md:py-36 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-sm text-accent-light font-semibold tracking-wider uppercase mb-3">
              Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)]">
              Let&apos;s Work Together
            </h2>
            <p className="text-muted mt-4 max-w-xl mx-auto leading-relaxed">
              Open to opportunities in data analysis, business intelligence, and
              financial analytics roles.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-14 max-w-4xl mx-auto">
          {/* Info */}
          <AnimatedSection>
            <div className="space-y-8">
              <div>
                <p className="text-sm text-accent-light font-semibold mb-2">
                  Email
                </p>
                <a
                  href="mailto:husseinredabbas@outlook.com"
                  className="text-foreground hover:text-accent-light transition-colors duration-200"
                >
                  husseinredabbas@outlook.com
                </a>
              </div>

              <div>
                <p className="text-sm text-accent-light font-semibold mb-3">
                  Connect
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://www.linkedin.com/in/el-hussein-mostafa-650081239/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 px-5 py-3 rounded-xl border border-card-border bg-card-bg hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 text-sm"
                  >
                    <svg
                      className="w-4.5 h-4.5 text-muted group-hover:text-accent-light transition-colors duration-200"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/husseinabbas-data"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 px-5 py-3 rounded-xl border border-card-border bg-card-bg hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 text-sm"
                  >
                    <svg
                      className="w-4.5 h-4.5 text-muted group-hover:text-accent-light transition-colors duration-200"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.15}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-5 py-3.5 rounded-xl bg-card-bg border border-card-border text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-5 py-3.5 rounded-xl bg-card-bg border border-card-border text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-5 py-3.5 rounded-xl bg-card-bg border border-card-border text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all duration-200 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 shadow-lg shadow-accent/20"
              >
                Send Message
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
