"use client";

import { motion, useReducedMotion } from "framer-motion";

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
      transition: { duration: 0.5 },
    },
  };

  const ctaButtonClass =
    "px-5 py-2.5 rounded-lg border border-sky-cyan bg-white text-sky-cyan text-sm font-semibold hover:bg-sky-cyan hover:border-sky-cyan hover:text-white hover:-translate-y-0.5 hover:shadow-md hover:shadow-sky-cyan/20 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white transition-all duration-200 w-full sm:w-auto text-center font-montserrat-alternates";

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
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-sky-cyan bg-sky-cyan-light border border-sky-cyan tracking-wide font-montserrat-alternates">
            JUNIOR AI DEVELOPER
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-light leading-tight font-cairo-play"
        >
          Full-Stack & AI Engineer
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-sm md:text-base text-text-secondary max-w-2xl mx-auto leading-relaxed font-montserrat"
        >
          Building responsive web applications and RAG systems with Next.js, React, TypeScript, Python, and FastAPI. Turning complex problems into elegant, production-ready solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a href="#projects" className={ctaButtonClass}>
            View Projects
          </a>
          <a href="#experience" className={ctaButtonClass}>
            Experience
          </a>
          <a
            href="/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={ctaButtonClass}
          >
            Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}