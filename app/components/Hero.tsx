"use client";

import { motion } from "framer-motion";
import Image from "next/image";

function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px]" />
      <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-12">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 to-purple-500/30 blur-[40px] scale-110" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent-light via-purple-400 to-accent opacity-60" />
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-background">
              <Image
                src="/profile.jpg"
                alt="EL-HUSSEIN MUSTAFA"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.08] tracking-tight font-[family-name:var(--font-sora)] mb-5"
          >
            <span className="bg-gradient-to-r from-accent-light to-purple-400 bg-clip-text text-transparent">
              ELHUSSEIN MOSTAFA
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm md:text-base text-accent-light/80 font-medium tracking-wide uppercase mb-8"
          >
            Financial Data Analyst &mdash; BI &amp; Business Analytics
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-base md:text-lg text-muted max-w-xl mx-auto mb-10 leading-relaxed"
          >
            I help businesses make smarter decisions through financial analysis,
            interactive dashboards, and data-driven insights. From raw data to
            executive reports &mdash; I bridge the gap.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#projects"
              onClick={(e) => smoothScroll(e, "#projects")}
              className="group px-8 py-3.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 shadow-lg shadow-accent/20"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => smoothScroll(e, "#contact")}
              className="px-8 py-3.5 rounded-xl border border-white/10 text-foreground font-semibold text-sm hover:border-accent/40 hover:bg-accent/5 transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 grid grid-cols-3 gap-10 max-w-md mx-auto"
          >
            {[
              { value: "50+", label: "SME Clients" },
              { value: "3+", label: "Years Experience" },
              { value: "10+", label: "Dashboards Built" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-foreground font-[family-name:var(--font-sora)]">
                  {s.value}
                </div>
                <div className="text-xs text-muted mt-1.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 rounded-full bg-accent-light"
          />
        </div>
      </motion.div>
    </section>
  );
}
