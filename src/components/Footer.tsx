"use client";

import { Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-sky-cyan bg-canvas/50 py-12 px-6 md:px-16" id="footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-semibold text-slate-light mb-3">M.Zaeem</h3>
            <p className="text-xs text-slate-subtle mb-4 leading-relaxed">Building full-stack web applications and practical AI systems.</p>
            <div className="flex gap-2">
              <a href="https://github.com/MuhammadZaeem500" target="_blank" rel="noopener noreferrer" className="p-2 rounded border border-sky-cyan text-slate-subtle hover:border-sky-cyan hover:text-sky-cyan transition" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/muhammad-zaeem-sheikh" target="_blank" rel="noopener noreferrer" className="p-2 rounded border border-sky-cyan text-slate-subtle hover:border-sky-cyan hover:text-sky-cyan transition" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-light tracking-wide mb-3">Navigate</h4>
            <ul className="space-y-2 text-xs text-slate-subtle">
              <li><a href="#hero" className="hover:text-sky-cyan transition">Home</a></li>
              <li><a href="#about" className="hover:text-sky-cyan transition">About</a></li>
              <li><a href="#skills" className="hover:text-sky-cyan transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-sky-cyan transition">Projects</a></li>
              <li><a href="#experience" className="hover:text-sky-cyan transition">Experience</a></li>
              <li><a href="#contact" className="hover:text-sky-cyan transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-light tracking-wide mb-3">Social</h4>
            <ul className="space-y-2 text-xs text-slate-subtle">
              <li><a href="https://github.com/MuhammadZaeem500" target="_blank" rel="noopener noreferrer" className="hover:text-sky-cyan transition">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/muhammad-zaeem-sheikh" target="_blank" rel="noopener noreferrer" className="hover:text-sky-cyan transition">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-light tracking-wide mb-3">Resources</h4>
            <ul className="space-y-2 text-xs text-slate-subtle">
              <li><a href="/CV.pdf" download="Muhammad Zaeem Resume.pdf" className="hover:text-sky-cyan transition">Resume</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sky-cyan pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-subtle">© {new Date().getFullYear()} M.Zaeem. All rights reserved.</p>
          <a href="#hero" className="p-2 rounded border border-sky-cyan text-slate-subtle hover:border-sky-cyan hover:text-sky-cyan hover:-translate-y-1 transition" aria-label="Back to top">
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
