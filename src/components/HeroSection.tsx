"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="pt-32 pb-20 px-6 md:px-16 max-w-6xl mx-auto text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Badge */}
        <div className="inline-block">
          <span className="text-xs font-medium text-accent-blue tracking-wide">
            JUNIOR AI DEVELOPER
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary leading-tight">
          Full-Stack & AI Engineer
        </h1>

        {/* Subheading */}
        <p className="text-sm md:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Building responsive web applications and RAG systems with Next.js, React, TypeScript, Python, and FastAPI.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded text-sm font-medium bg-accent-blue text-dark-bg hover:bg-blue-500 transition duration-200"
          >
            View Projects
          </a>
          <a
            href="#experience"
            className="px-5 py-2.5 rounded text-sm font-medium border border-slate-800 text-accent-blue hover:border-slate-700 hover:bg-dark-surface transition duration-200"
          >
            Experience
          </a>
          <a
            href="/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded text-sm font-medium border border-slate-800 text-text-secondary hover:text-text-primary hover:border-slate-700 transition duration-200"
          >
            Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
