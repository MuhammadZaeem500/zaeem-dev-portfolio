"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="hero"
      className="pt-32 pb-20 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl mx-auto space-y-6"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="inline-block">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-accent-blue bg-accent-blue/5 border border-accent-blue/20 tracking-wide">
            JUNIOR AI DEVELOPER
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary leading-tight"
        >
          Full-Stack & AI Engineer
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Building responsive web applications and RAG systems with Next.js, React, TypeScript, Python, and FastAPI. Turning complex problems into elegant, production-ready solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#projects"
            className="px-5 py-2.5 rounded bg-accent-blue text-dark-bg text-sm font-medium hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors duration-200 w-full sm:w-auto text-center"
          >
            View Projects
          </a>
          <a
            href="#experience"
            className="px-5 py-2.5 rounded border border-slate-800 text-accent-blue text-sm font-medium hover:border-accent-blue hover:bg-accent-blue/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Experience
          </a>
          <a
            href="/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded border border-slate-800 text-text-secondary text-sm font-medium hover:text-text-primary hover:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
