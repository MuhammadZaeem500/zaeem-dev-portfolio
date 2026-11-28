"use client";
import React, { useMemo, useState } from "react";

const EXPERIENCES = [
  {
    id: "cognition-sync",
    role: "Junior AI Developer",
    company: "Cognition Sync",
    period: "Nov 2026 – Present",
    isCurrent: true,
    tracks: ["ai-ml", "fullstack"],
    summary: "Building Retrieval-Augmented Generation (RAG) workflows and AI-backed application services, including multi-user document intelligence pipelines with source citations.",
    highlights: [
      "Implemented multi-format document ingestion supporting PDF, DOCX, XLSX, CSV, and Markdown files.",
      "Built local semantic search and retrieval using FastEmbed and ChromaDB with similarity-scored citations.",
      "Developed backend endpoints, authentication flows, and containerized deployment setups.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "FastEmbed", "JWT Auth", "Docker"],
    skillsDemonstrated: ["RAG Pipelines & Vector Search", "Document Ingestion & Indexing", "Backend APIs & Containerization"],
  },
  {
    id: "big-brains",
    role: "AI & Machine Learning Intern",
    company: "Big Brains",
    period: "Aug 2026 – Sep 2026",
    tracks: ["ai-ml"],
    summary: "Worked on data preprocessing, exploratory analysis, feature engineering, supervised model training, and interactive model deployment.",
    highlights: [
      "Cleaned and analyzed structured datasets using Python, Pandas, and NumPy.",
      "Trained and evaluated classification and regression models with Scikit-learn and visualized findings with Matplotlib and Seaborn.",
      "Exposed trained models through interactive web interfaces and APIs using Gradio and FastAPI.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Gradio", "FastAPI"],
    skillsDemonstrated: ["Data Preprocessing & EDA", "Supervised ML Modeling", "Interactive Model Serving"],
  },
  {
    id: "fiverr",
    role: "Freelance Web & AI Developer",
    company: "Fiverr",
    period: "2025 – 2026",
    tracks: ["fullstack", "ai-ml"],
    summary: "Delivered custom responsive web applications, frontend interfaces, and RAG AI assistant solutions for clients.",
    highlights: [
      "Built responsive client websites and interfaces using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Created custom RAG document-QA workflows tailored to client files and requirements.",
      "Handled end-to-end implementation, deployment, and client revisions.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Vercel"],
    skillsDemonstrated: ["Client Project Delivery", "Full-Stack & RAG Development", "Responsive Web Engineering"],
  },
  {
    id: "the-dev-corporate",
    role: "Frontend Intern",
    company: "The Dev Corporate",
    period: "Nov 2024 – May 2025",
    tracks: ["fullstack"],
    summary: "Developed responsive frontend interfaces, reusable component libraries, and API integrations in React and Next.js.",
    highlights: [
      "Built reusable React and Next.js components with TypeScript and responsive styling.",
      "Integrated REST APIs and managed component state across multi-view features.",
      "Refined layouts, responsiveness, and UI interactions across desktop and mobile viewports.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git & GitHub"],
    skillsDemonstrated: ["Reusable UI Components", "API & State Integration", "Responsive Frontend Design"],
  },
];

const TRACK_FILTERS = [
  { key: "all", label: "All Experience" },
  { key: "ai-ml", label: "AI & ML" },
  { key: "fullstack", label: "Frontend & Full-Stack" },
];

export default function Experience() {
  const [activeTrack, setActiveTrack] = useState("all");
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);

  const filteredExperiences = useMemo(() => {
    if (activeTrack === "all") return EXPERIENCES;
    return EXPERIENCES.filter((item) => item.tracks.includes(activeTrack));
  }, [activeTrack]);

  const activeExperience = useMemo(() => {
    return filteredExperiences.find((item) => item.id === selectedId) ?? filteredExperiences[0] ?? EXPERIENCES[0];
  }, [filteredExperiences, selectedId]);

  const handleTrackChange = (track) => {
    setActiveTrack(track);
    const nextList = track === "all" ? EXPERIENCES : EXPERIENCES.filter((item) => item.tracks.includes(track));
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="experience" className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Experience</h2>
        <p className="text-text-secondary text-sm md:text-base">Hands-on work across frontend engineering, full-stack web apps, machine learning, and RAG systems.</p>
      </div>

      <div className="mb-12 flex flex-wrap gap-2">
        {TRACK_FILTERS.map((filter) => {
          const isActive = activeTrack === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => handleTrackChange(filter.key)}
              className={`px-4 py-2 rounded text-sm font-medium transition duration-200 \${isActive ? "bg-accent-blue text-dark-bg" : "border border-slate-800 text-text-secondary hover:border-slate-700 hover:text-text-primary"}`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
        <div className="lg:col-span-5 space-y-3">
          {filteredExperiences.map((item, idx) => {
            const isSelected = item.id === activeExperience.id;
            const isLast = idx === filteredExperiences.length - 1;

            return (
              <div key={item.id} className="flex gap-4">
                <div className="flex flex-col items-center pt-1">
                  <div
                    className={`h-3 w-3 rounded-full border border-accent-blue \${isSelected ? "bg-accent-blue" : "bg-dark-bg"} transition duration-200`}
                  />
                  {!isLast && <div className="w-px h-12 bg-slate-800 mt-1" />}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left pb-4 transition duration-200 \${isSelected ? "border-l-2 border-accent-blue pl-4 opacity-100" : "border-l border-slate-800 pl-4 opacity-70 hover:opacity-100"}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium text-text-secondary">{item.period}</span>
                    {item.isCurrent && <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-dark-surface border border-accent-blue text-accent-blue"><span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />Current</span>}
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm mb-0.5">{item.role}</h3>
                  <p className="text-xs text-accent-blue">{item.company}</p>
                </button>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <div className="p-6 rounded border border-slate-800 bg-dark-surface space-y-6">
            <div>
              <span className="text-xs font-medium text-accent-blue tracking-wide">{activeExperience.company}</span>
              <h3 className="text-2xl font-bold text-text-primary mt-2">{activeExperience.role}</h3>
              <p className="text-xs text-text-secondary mt-1">{activeExperience.period}</p>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">{activeExperience.summary}</p>

            <div>
              <h4 className="text-xs font-semibold text-accent-blue tracking-wide mb-3">Key Contributions</h4>
              <ul className="space-y-2">
                {activeExperience.highlights.map((point, idx) => <li key={idx} className="flex gap-3 text-sm text-text-secondary"><span className="text-accent-blue mt-1">→</span><span>{point}</span></li>)}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-accent-blue tracking-wide mb-2">Core Capabilities</h4>
              <div className="flex flex-wrap gap-2">
                {activeExperience.skillsDemonstrated.map((skill) => <span key={skill} className="px-2.5 py-1 rounded text-xs font-medium bg-dark-bg border border-slate-800 text-text-secondary">{skill}</span>)}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-accent-blue tracking-wide mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {activeExperience.stack.map((tech) => <span key={tech} className="px-2.5 py-1 rounded text-xs font-medium bg-dark-bg border border-slate-800 text-text-secondary">{tech}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
