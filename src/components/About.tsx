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
          <motion.div 
            whileHover={{ y: -4 }}
            className="w-full max-w-sm aspect-square rounded-lg overflow-hidden border border-sky-cyan bg-canvas/50 transition-all duration-300 cursor-pointer"
          >
            <img
              src="/Images/Me-Imagined.jpg"
              alt="Muhammad Zaeem"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-4 font-cairo-play">
              About Me
            </h2>
            <p className="text-slate-subtle leading-relaxed font-montserrat">
              I&apos;m a BS Computer Science student building full-stack web applications and practical AI/ML solutions. I work across frontend interfaces, backend APIs, vector search, and predictive modeling.
            </p>
            <p className="text-slate-subtle leading-relaxed mt-4 font-montserrat">
              My core stack spans React.js, Next.js, TypeScript, Tailwind CSS, NestJS, Prisma, PostgreSQL alongside Python, FastAPI, Scikit-learn, Pandas, ChromaDB, and FastEmbed.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <motion.div 
              whileHover={{ y: -4 }}
              className="p-4 rounded border border-sky-cyan bg-canvas/50 transition-all duration-300 cursor-pointer hover:shadow-lg"
            >
              <h3 className="font-semibold text-sm text-sky-cyan mb-2 font-montserrat-alternates">
                Frontend & Full-Stack
              </h3>
              <p className="text-xs text-slate-subtle">
                Next.js, React, TypeScript, NestJS, Prisma, PostgreSQL
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="p-4 rounded border border-sky-cyan bg-canvas/50 transition-all duration-300 cursor-pointer hover:shadow-lg"
            >
              <h3 className="font-semibold text-sm text-sky-cyan mb-2 font-montserrat-alternates">
                RAG & Vector AI
              </h3>
              <p className="text-xs text-slate-subtle">
                Python, FastAPI, ChromaDB, FastEmbed, Citation QA
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="p-4 rounded border border-sky-cyan bg-canvas/50 transition-all duration-300 cursor-pointer hover:shadow-lg sm:col-span-2"
            >
              <h3 className="font-semibold text-sm text-sky-cyan mb-2 font-montserrat-alternates">
                Data & ML
              </h3>
              <p className="text-xs text-slate-subtle">
                Pandas, NumPy, Scikit-learn, Matplotlib, Gradio
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
