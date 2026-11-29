"use client";

import { motion } from "framer-motion";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "MUI",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      "Node.js",
      "NestJS",
      "FastAPI",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "REST APIs",
    ],
  },
  {
    title: "AI, RAG & ML",
    items: [
      "Python",
      "RAG Pipelines",
      "ChromaDB",
      "FastEmbed",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib & Seaborn",
    ],
  },
  {
    title: "Tools & Cloud",
    items: [
      "Git & GitHub",
      "Docker",
      "Vercel",
      "Render",
      "Firebase Auth",
      "JWT Auth",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-3 font-cairo-play">
          Technical Skills
        </h2>
        <p className="text-text-secondary text-sm md:text-base font-montserrat">
          Technologies used across full-stack engineering, AI systems, and data workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="p-5 rounded border-2 border-slate-200 bg-canvas-dark space-y-4 shadow-sm hover:border-sky-cyan transition duration-300"
          >
            <h3 className="font-semibold text-sm text-sky-cyan font-montserrat-alternates">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded text-xs font-medium bg-white text-text-secondary border border-slate-200 hover:border-sky-cyan hover:text-sky-cyan transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
