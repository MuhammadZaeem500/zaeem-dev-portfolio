"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDetails from "./ProjectDetails";
import { CheckSquare2, Square } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Ethan Suero",
    category: "frontend",
    description:
      "Sleek React.js portfolio showcasing digital design services with responsive MUI components.",
    image: "/Images/EthanSuero.png",
    tech: ["React.js", "MUI", "TypeScript", "Framer Motion"],
    liveUrl: "http://ethan-suero-chi.vercel.app/",
    githubUrl: "https://github.com/MuhammadZaeem500/ethan-suero",
  },
  {
    id: 2,
    title: "Horizon",
    category: "frontend",
    description:
      "Responsive immigration and residency guidance platform built with Next.js and Tailwind CSS.",
    image: "/Images/Horizon.jpg",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    id: 3,
    title: "PulmoAI",
    category: "fullstack",
    description:
      "AI-powered pulmonary disease advisory platform with role-based portals for patients, doctors, and admins.",
    image: "/Images/PulmoAI.png",
    tech: ["Next.js", "React.js", "TypeScript", "FastAPI", "PostgreSQL"],
    liveUrl: "https://pulmo-ai-ochre.vercel.app/",
    githubUrl: "https://github.com/MuhammadZaeem500/pulmo-ai",
  },
  {
    id: 4,
    title: "Cognitive Vault",
    category: "ai",
    description:
      "Multi-user RAG document intelligence assistant. Upload files and receive grounded answers with source citations.",
    image: "/Images/CognitiveVault.png",
    tech: ["Python", "FastAPI", "ChromaDB", "FastEmbed", "Docker"],
    liveUrl: "https://cognitive-vault.onrender.com/",
    githubUrl: "https://github.com/MuhammadZaeem500/cognitive-vault",
  },
  {
    id: 5,
    title: "NYC Cab Service",
    category: "ai",
    description:
      "End-to-end data analysis and fare prediction system trained on 2.3M NYC Yellow Taxi trip records.",
    image: "/Images/NYC.png",
    tech: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Render"],
    liveUrl: "https://nyc-yellow-taxi-data-analysis.onrender.com/",
  },
  {
    id: 6,
    title: "LoanLens",
    category: "ai",
    description:
      "Loan approval prediction system with 92.62% accuracy. Interactive Gradio interface for eligibility predictions.",
    image: "/Images/LoansLens.png",
    tech: ["Python", "Scikit-learn", "Pandas", "Seaborn", "Gradio"],
    liveUrl: "https://loan-lens-vkb3.onrender.com/",
    githubUrl: "https://github.com/MuhammadZaeem500/loan-lens",
  },
  {
    id: 7,
    title: "BookShelf",
    category: "fullstack",
    description:
      "Full-stack book discovery platform inspired by Letterboxd with reading shelves, reviews, and social feeds.",
    image: "/Images/BookShelf.png",
    tech: ["Next.js", "TypeScript", "NestJS", "Prisma", "PostgreSQL"],
    liveUrl: "https://www.booksshelf.me/",
    githubUrl: "https://github.com/MuhammadZaeem500/book-shelf",
  },
];

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "frontend", label: "Frontend" },
  { key: "fullstack", label: "Full-Stack" },
  { key: "ai", label: "AI & ML" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="py-20 px-6 md:px-16 max-w-6xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-light mb-3 font-cairo-play">Featured Projects</h2>
        <p className="text-slate-subtle text-sm md:text-base font-montserrat">Work across frontend, full-stack, and AI / machine learning.</p>
      </div>

      <div className="mb-12 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded text-sm font-medium transition duration-200 border ${
                isActive
                  ? "border-sky-cyan bg-sky-cyan/10"
                  : "border-text-slate-subtle/30 hover:border-sky-cyan"
              } font-montserrat-alternates`}
            >
              {isActive ? (
                <CheckSquare2 className="w-4 h-4 text-sky-cyan" />
              ) : (
                <Square className="w-4 h-4 text-slate-subtle/50" />
              )}
              <span className={isActive ? "text-sky-cyan font-semibold" : "text-slate-subtle"}>
                {f.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-20">
        {filteredProjects.map((p, i) => (
          <motion.section
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`${i % 2 === 0 ? "flex justify-start" : "flex justify-end"}`}
          >
            <div
              className={`w-full lg:w-1/2 space-y-6 p-6 md:p-8 rounded border transition duration-300 ${
                activeFilter === "all" || p.category === activeFilter
                  ? "border-sky-cyan bg-sky-cyan/5"
                  : "border-transparent"
              }`}
            >
              <div className="space-y-6">
                {/* Image */}
                <div className="aspect-video rounded border border-text-slate-subtle/30 bg-canvas/50 overflow-hidden flex items-center justify-center group">
                  {!failedImages[p.id] ? (
                    <img src={p.image} alt={p.title} onError={() => setFailedImages((prev) => ({ ...prev, [p.id]: true }))} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  ) : (
                    <div className="text-center space-y-2">
                      <p className="text-sm text-slate-subtle">Image unavailable</p>
                      <p className="text-xs text-slate-subtle/60">{p.title}</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-light font-cairo-play">{p.title}</h3>
                  <p className="text-slate-subtle leading-relaxed text-sm md:text-base font-montserrat">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => setSelectedProjectId(p.id)} className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium bg-sky-cyan text-canvas hover:opacity-90 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan font-montserrat-alternates">View Project <span>→</span></button>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded border border-text-slate-subtle text-slate-subtle text-sm font-medium hover:border-sky-cyan hover:text-sky-cyan transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan font-montserrat-alternates">Live</a>
                    )}
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded border border-text-slate-subtle text-slate-subtle text-sm font-medium hover:border-sky-cyan hover:text-sky-cyan transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan font-montserrat-alternates">Code</a>
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-text-slate-subtle/20">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded text-xs font-medium bg-canvas border border-text-slate-subtle/20 text-slate-subtle hover:border-sky-cyan hover:text-sky-cyan transition-colors duration-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <AnimatePresence>
        {selectedProjectId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 bg-canvas/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded border border-text-slate-subtle/30 bg-canvas/50"
            >
              <button onClick={() => setSelectedProjectId(null)} className="absolute top-4 right-4 p-2 text-slate-subtle hover:text-sky-cyan hover:bg-canvas/50 rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-cyan" aria-label="Close">✕</button>
              <div className="p-6 md:p-8 overflow-y-auto max-h-[80vh]"><ProjectDetails projectId={selectedProjectId} /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
