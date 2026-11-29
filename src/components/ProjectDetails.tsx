"use client";
import { motion } from "framer-motion";
import { ProjectDetailsProps } from "@/types";

export default function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const getProjectDetails = (id: number) => {
    const details: Record<number, any> = {
      1: {
        title: "Ethan Suero",
        liveUrl: "http://ethan-suero-chi.vercel.app/",
        githubUrl: "https://github.com/MuhammadZaeem500/ethan-suero",
        implementations: [
          { title: "Service Showcase", desc: "Interactive service cards for digital design and Webflow offerings." },
          { title: "Responsive Design", desc: "MUI grid system and CSS-in-js for responsive layouts." },
          { title: "Reusable Components", desc: "Modular React components for consistent UI." },
          { title: "Animations", desc: "Framer Motion transitions for smooth UX." },
          { title: "Deployment", desc: "Hosted on Vercel for global performance." },
        ],
        stack: [
          { title: "Framework", items: ["React.js"] },
          { title: "Styling", items: ["MUI", "CSS-in-js"] },
          { title: "Components", items: ["Reusable React Components"] },
          { title: "Animations", items: ["Framer Motion"] },
          { title: "Deployment", items: ["Vercel"] },
        ],
      },
      2: {
        title: "Horizon",
        implementations: [
          { title: "Multi-Page Navigation", desc: "Multi-page app using Next.js routing." },
          { title: "Reusable Components", desc: "Modular React components for reusability." },
          { title: "Data Handling", desc: "Structured visa info in utility files." },
          { title: "React Hooks", desc: "Dynamic content with React Hooks." },
          { title: "Animations & Responsive", desc: "Framer Motion and Tailwind styling." },
          { title: "Deployment", desc: "Deployed on Vercel." },
        ],
        stack: [
          { title: "Framework", items: ["Next.js"] },
          { title: "Styling", items: ["Tailwind CSS"] },
          { title: "Hooks", items: ["useMemo", "useRef", "useEffect"] },
          { title: "Deployment", items: ["Vercel"] },
        ],
      },
      3: {
        title: "PulmoAI",
        liveUrl: "https://pulmo-ai-ochre.vercel.app/",
        githubUrl: "https://github.com/MuhammadZaeem500/pulmo-ai",
        implementations: [
          { title: "Role-Based Portals", desc: "Portals for patients, doctors, and admins." },
          { title: "Medical Records", desc: "Records, symptom tracking, prescriptions." },
          { title: "Appointments", desc: "Appointment management and messaging." },
          { title: "AI Integration", desc: "AI-assisted health workflows." },
        ],
        stack: [
          { title: "Frontend", items: ["Next.js", "React.js", "TypeScript"] },
          { title: "Backend", items: ["NestJS", "FastAPI"] },
          { title: "Database", items: ["PostgreSQL", "Prisma"] },
          { title: "Deployment", items: ["Vercel", "Render"] },
        ],
      },
      4: {
        title: "Cognitive Vault",
        liveUrl: "https://cognitive-vault.onrender.com/",
        githubUrl: "https://github.com/MuhammadZaeem500/cognitive-vault",
        implementations: [
          { title: "Document Ingestion", desc: "PDF, DOCX, XLSX, CSV, Markdown support." },
          { title: "Vector Search", desc: "Embeddings with FastEmbed and ChromaDB." },
          { title: "Source Citations", desc: "Answers with source references." },
          { title: "Multi-User Workspace", desc: "JWT authentication and data isolation." },
          { title: "Containerized", desc: "Docker packaging for Render deployment." },
        ],
        stack: [
          { title: "Backend", items: ["Python", "FastAPI"] },
          { title: "Search", items: ["ChromaDB", "FastEmbed"] },
          { title: "Auth", items: ["JWT", "SQLite"] },
          { title: "Deployment", items: ["Docker", "Render"] },
        ],
      },
      5: {
        title: "NYC Cab Service",
        liveUrl: "https://nyc-yellow-taxi-data-analysis.onrender.com/",
        implementations: [
          { title: "Data Processing", desc: "Cleaned 2.3M trip records." },
          { title: "Feature Engineering", desc: "Extracted temporal features from timestamps." },
          { title: "EDA", desc: "Analyzed fare distributions and patterns." },
          { title: "Fare Prediction", desc: "Linear Regression with R² 0.946, MAE $1.51." },
          { title: "Web API", desc: "FastAPI endpoint on Render." },
        ],
        stack: [
          { title: "Data", items: ["Python", "Pandas", "NumPy"] },
          { title: "ML", items: ["Scikit-learn"] },
          { title: "Viz", items: ["Matplotlib"] },
          { title: "Deploy", items: ["FastAPI", "Render"] },
        ],
      },
      6: {
        title: "LoanLens",
        liveUrl: "https://loan-lens-vkb3.onrender.com/",
        githubUrl: "https://github.com/MuhammadZaeem500/loan-lens",
        implementations: [
          { title: "Loan Pipeline", desc: "Processed 4,269 applicant records." },
          { title: "Feature Correlation", desc: "Evaluated financial attributes." },
          { title: "Classification", desc: "Logistic Regression with 92.62% accuracy." },
          { title: "Interactive UI", desc: "Real-time predictions via Gradio." },
        ],
        stack: [
          { title: "Data & ML", items: ["Python", "Pandas", "Scikit-learn"] },
          { title: "Viz", items: ["Matplotlib", "Seaborn"] },
          { title: "UI", items: ["Gradio", "FastAPI"] },
          { title: "Deploy", items: ["Render"] },
        ],
      },
      7: {
        title: "BookShelf",
        liveUrl: "https://www.booksshelf.me/",
        githubUrl: "https://github.com/MuhammadZaeem500/book-shelf",
        implementations: [
          { title: "Full-Stack", desc: "Next.js, TypeScript, NestJS, Prisma, PostgreSQL." },
          { title: "Reading Shelves", desc: "Track books with ratings and reviews." },
          { title: "Book Search", desc: "Multi-mode search with API integration." },
          { title: "Social Features", desc: "Profiles, following, activity feeds." },
          { title: "Auth & Deploy", desc: "Vercel and Render deployment." },
        ],
        stack: [
          { title: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
          { title: "Backend", items: ["NestJS", "Node.js", "REST APIs"] },
          { title: "Database", items: ["PostgreSQL", "Prisma ORM"] },
          { title: "Deploy", items: ["Vercel", "Render"] },
        ],
      },
    };
    return details[id];
  };

  const details = getProjectDetails(projectId);

  if (!details) {
    return (
      <div className="text-center py-8">
        <p className="text-text-secondary">Details coming soon...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary">{details.title}</h2>
        <div className="flex flex-wrap gap-3">
          {details.liveUrl && (
            <a
              href={details.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium bg-accent-blue text-dark-bg hover:bg-blue-500 transition"
            >
              Live Demo <span>↗</span>
            </a>
          )}
          {details.githubUrl && (
            <a
              href={details.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded text-sm font-medium border border-slate-800 text-accent-blue hover:border-accent-blue transition"
            >
              Source Code <span>↗</span>
            </a>
          )}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h3 className="text-lg font-bold text-text-primary mb-4">Key Implementations</h3>
        <ul className="space-y-3">
          {details.implementations.map((item, i) => (
            <motion.li
              key={i}
              className="p-3 rounded border border-slate-800 bg-dark-bg text-text-secondary text-sm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <strong className="text-accent-blue">{item.title}</strong> – {item.desc}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
        <h3 className="text-lg font-bold text-text-primary mb-4">Technical Stack</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {details.stack.map((stack, i) => (
            <motion.div
              key={i}
              className="p-4 rounded border border-slate-800 bg-dark-bg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <h4 className="font-semibold text-accent-blue text-sm mb-2">{stack.title}</h4>
              <div className="flex flex-wrap gap-2">
                {stack.items.map((item) => (
                  <span key={item} className="px-2.5 py-1 rounded text-xs bg-dark-bg border border-slate-800 text-text-secondary">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
