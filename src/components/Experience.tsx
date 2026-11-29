"use client";
import React, { useMemo, useState } from "react";

const EXPERIENCES = [
  {
    id: "cognition-sync",
    role: "Junior AI Developer",
    company: "Cognition Sync",
    period: "Nov 2026 – Present",
    isCurrent: true,
    categories: ["AI & ML", "Full-Stack"],
    summary:
      "Building Retrieval-Augmented Generation (RAG) workflows and AI-backed application services, including multi-user document intelligence pipelines with source citations.",
    highlights: [
      "Implemented multi-format document ingestion supporting PDF, DOCX, XLSX, CSV, and Markdown files.",
      "Built local semantic search and retrieval using FastEmbed and ChromaDB with similarity-scored citations.",
      "Developed backend endpoints, authentication flows, and containerized deployment setups.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "FastEmbed", "JWT Auth", "Docker"],
    skillsDemonstrated: [
      "RAG Pipelines & Vector Search",
      "Document Ingestion & Indexing",
      "Backend APIs & Containerization",
    ],
  },
  {
    id: "big-brains",
    role: "AI & Machine Learning Intern",
    company: "Big Brains",
    period: "Aug 2026 – Sep 2026",
    categories: ["AI & ML"],
    summary:
      "Worked on data preprocessing, exploratory analysis, feature engineering, supervised model training, and interactive model deployment.",
    highlights: [
      "Cleaned and analyzed structured datasets using Python, Pandas, and NumPy.",
      "Trained and evaluated classification and regression models with Scikit-learn and visualized findings with Matplotlib and Seaborn.",
      "Exposed trained models through interactive web interfaces and APIs using Gradio and FastAPI.",
    ],
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Gradio",
      "FastAPI",
    ],
    skillsDemonstrated: [
      "Data Preprocessing & EDA",
      "Supervised ML Modeling",
      "Interactive Model Serving",
    ],
  },
  {
    id: "fiverr",
    role: "Freelance Web & AI Developer",
    company: "Fiverr",
    period: "2025 – 2026",
    categories: ["Frontend", "Full-Stack", "AI & ML"],
    summary:
      "Delivered custom responsive web applications, frontend interfaces, and RAG AI assistant solutions for clients.",
    highlights: [
      "Built responsive client websites and interfaces using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Created custom RAG document-QA workflows tailored to client files and requirements.",
      "Handled end-to-end implementation, deployment, and client revisions.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Vercel",
    ],
    skillsDemonstrated: [
      "Client Project Delivery",
      "Full-Stack & RAG Development",
      "Responsive Web Engineering",
    ],
  },
  {
    id: "the-dev-corporate",
    role: "Frontend Intern",
    company: "The Dev Corporate",
    period: "Nov 2024 – May 2025",
    categories: ["Frontend", "Full-Stack"],
    summary:
      "Developed responsive frontend interfaces, reusable component libraries, and API integrations in React and Next.js.",
    highlights: [
      "Built reusable React and Next.js components with TypeScript and responsive styling.",
      "Integrated REST APIs and managed component state across multi-view features.",
      "Refined layouts, responsiveness, and UI interactions across desktop and mobile viewports.",
    ],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Git & GitHub",
    ],
    skillsDemonstrated: [
      "Reusable UI Components",
      "API & State Integration",
      "Responsive Frontend Design",
    ],
  },
];

export default function Experience() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);

  const activeExperience = useMemo(() => {
    return EXPERIENCES.find((item) => item.id === selectedId) ?? EXPERIENCES[0];
  }, [selectedId]);

  return (
    <section id="experience" className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-2">
          Experience
        </h2>
        <p className="text-slate-subtle text-sm md:text-base">
          Hands-on work across frontend engineering, full-stack web apps,
          machine learning, and RAG systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
        <div className="lg:col-span-5 space-y-3">
          {EXPERIENCES.map((item, idx) => {
            const isSelected = item.id === activeExperience.id;
            const isLast = idx === EXPERIENCES.length - 1;

            return (
              <div key={item.id} className="flex gap-4">
                <div className="flex flex-col items-center pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-label={`Select ${item.role} at ${item.company}`}
                    aria-pressed={isSelected}
                    className={`h-3.5 w-3.5 rounded-full border border-sky-cyan cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                      isSelected
                        ? "bg-sky-cyan ring-4 ring-sky-cyan/20 scale-110"
                        : "bg-white hover:bg-sky-cyan/30 hover:scale-110"
                    }`}
                  />
                  {!isLast && (
                    <div className="w-px h-12 bg-slate-subtle/20 mt-1" />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left pb-4 cursor-pointer transition duration-200 ${
                    isSelected
                      ? "border-l-2 border-sky-cyan pl-4 opacity-100"
                      : "border-l border-slate-subtle/30 pl-4 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-subtle">
                      {item.period}
                    </span>
                    {item.isCurrent && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-canvas/50 border border-sky-cyan text-sky-cyan">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-cyan" />
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-light text-sm mb-0.5">
                    {item.role}
                  </h3>
                  <p className="text-xs text-sky-cyan">{item.company}</p>
                </button>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <div className="p-6 md:p-8 rounded border border-slate-subtle/30 bg-canvas/50 space-y-6 sticky top-32">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-2 h-2 rounded-full bg-sky-cyan" />
                <span className="text-xs font-medium text-sky-cyan tracking-wide uppercase">
                  {activeExperience.company}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-light mt-3">
                {activeExperience.role}
              </h3>
              <p className="text-xs text-slate-subtle mt-2">
                {activeExperience.period}
              </p>
            </div>

            <div className="border-t border-slate-subtle/20 pt-6">
              <p className="text-sm text-slate-subtle leading-relaxed">
                {activeExperience.summary}
              </p>
            </div>

            <div className="border-t border-slate-subtle/20 pt-6">
              <h4 className="text-xs font-semibold text-sky-cyan tracking-wide uppercase mb-4">
                Key Contributions
              </h4>
              <ul className="space-y-3">
                {activeExperience.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm text-slate-subtle"
                  >
                    <span className="text-sky-cyan font-bold mt-0.5 shrink-0">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-subtle/20 pt-6">
              <h4 className="text-xs font-semibold text-sky-cyan tracking-wide uppercase mb-4">
                Core Capabilities
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeExperience.skillsDemonstrated.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded text-xs font-medium bg-sky-cyan/10 border border-sky-cyan/40 text-slate-light hover:border-sky-cyan hover:bg-sky-cyan/20 transition duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-subtle/20 pt-6">
              <h4 className="text-xs font-semibold text-sky-cyan tracking-wide uppercase mb-4">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeExperience.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-2 rounded text-xs font-medium bg-canvas border border-slate-subtle/30 text-slate-subtle hover:border-sky-cyan hover:text-slate-light transition duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}