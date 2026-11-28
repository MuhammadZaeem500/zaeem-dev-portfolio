"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        {/* Profile Image */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-sm aspect-square rounded-lg overflow-hidden border border-slate-800 bg-dark-surface">
            <img
              src="/Images/Me-Imagined.jpg"
              alt="Muhammad Zaeem"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              About Me
            </h2>
            <p className="text-text-secondary leading-relaxed">
              I'm a BS Computer Science student building full-stack web applications and practical AI/ML solutions. I work across frontend interfaces, backend APIs, vector search, and predictive modeling.
            </p>
            <p className="text-text-secondary leading-relaxed mt-4">
              My core stack spans React.js, Next.js, TypeScript, Tailwind CSS, NestJS, Prisma, PostgreSQL alongside Python, FastAPI, Scikit-learn, Pandas, ChromaDB, and FastEmbed.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded border border-slate-800 bg-dark-surface">
              <h3 className="font-semibold text-sm text-accent-blue mb-2">
                Frontend & Full-Stack
              </h3>
              <p className="text-xs text-text-secondary">
                Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL
              </p>
            </div>

            <div className="p-4 rounded border border-slate-800 bg-dark-surface">
              <h3 className="font-semibold text-sm text-accent-blue mb-2">
                RAG & Vector AI
              </h3>
              <p className="text-xs text-text-secondary">
                Python, FastAPI, ChromaDB, FastEmbed, Citation QA
              </p>
            </div>

            <div className="p-4 rounded border border-slate-800 bg-dark-surface sm:col-span-2">
              <h3 className="font-semibold text-sm text-accent-blue mb-2">
                Data & ML
              </h3>
              <p className="text-xs text-text-secondary">
                Pandas, NumPy, Scikit-learn, Matplotlib, Gradio
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
