"use client";

import { Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-dark-surface py-12 px-6 md:px-16" id="footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-3">M.Zaeem</h3>
            <p className="text-xs text-text-secondary mb-4 leading-relaxed">Building full-stack web applications and practical AI systems.</p>
            <div className="flex gap-2">
              <a href="https://github.com/MuhammadZaeem500" target="_blank" rel="noopener noreferrer" className="p-2 rounded border border-slate-800 text-text-secondary hover:border-accent-blue hover:text-accent-blue transition" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/muhammad-zaeem-sheikh" target="_blank" rel="noopener noreferrer" className="p-2 rounded border border-slate-800 text-text-secondary hover:border-accent-blue hover:text-accent-blue transition" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-text-primary tracking-wide mb-3">Navigate</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><a href="#hero" className="hover:text-accent-blue transition">Home</a></li>
              <li><a href="#about" className="hover:text-accent-blue transition">About</a></li>
              <li><a href="#skills" className="hover:text-accent-blue transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-accent-blue transition">Projects</a></li>
              <li><a href="#experience" className="hover:text-accent-blue transition">Experience</a></li>
              <li><a href="#contact" className="hover:text-accent-blue transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-text-primary tracking-wide mb-3">Social</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><a href="https://github.com/MuhammadZaeem500" target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/muhammad-zaeem-sheikh" target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-text-primary tracking-wide mb-3">Resources</h4>
            <ul className="space-y-2 text-xs text-text-secondary">
              <li><a href="/CV.pdf" download="Muhammad Zaeem Resume.pdf" className="hover:text-accent-blue transition">Resume</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">© {new Date().getFullYear()} M.Zaeem. All rights reserved.</p>
          <a href="#hero" className="p-2 rounded border border-slate-800 text-text-secondary hover:border-accent-blue hover:text-accent-blue hover:-translate-y-1 transition" aria-label="Back to top">
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
