"use client";

import { Github, Linkedin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-slate-200 bg-canvas-dark py-12 px-6 md:px-16" id="footer">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
          <div>
            <h3 className="text-sm font-semibold text-slate-light mb-3 font-montserrat-alternates">M.Zaeem</h3>
            <p className="text-xs text-text-secondary mb-4 leading-relaxed font-montserrat max-w-xs mx-auto md:mx-0">
              Building full-stack web applications and practical AI systems.
            </p>
            <div className="flex justify-center md:justify-start gap-2">
              <a
                href="https://github.com/MuhammadZaeem500"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border-2 border-slate-200 text-slate-light hover:border-sky-cyan hover:text-sky-cyan hover:bg-sky-cyan-light transition"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-zaeem-sheikh"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border-2 border-slate-200 text-slate-light hover:border-sky-cyan hover:text-sky-cyan hover:bg-sky-cyan-light transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-sky-cyan tracking-wide mb-3 font-montserrat-alternates uppercase">Navigate</h4>
            <ul className="space-y-2 text-xs text-text-secondary font-montserrat">
              <li><a href="#hero" className="hover:text-sky-cyan transition">Home</a></li>
              <li><a href="#about" className="hover:text-sky-cyan transition">About</a></li>
              <li><a href="#skills" className="hover:text-sky-cyan transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-sky-cyan transition">Projects</a></li>
              <li><a href="#experience" className="hover:text-sky-cyan transition">Experience</a></li>
              <li><a href="#contact" className="hover:text-sky-cyan transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-sky-cyan tracking-wide mb-3 font-montserrat-alternates uppercase">Social</h4>
            <ul className="space-y-2 text-xs text-text-secondary font-montserrat">
              <li><a href="https://github.com/MuhammadZaeem500" target="_blank" rel="noopener noreferrer" className="hover:text-sky-cyan transition">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/muhammad-zaeem-sheikh" target="_blank" rel="noopener noreferrer" className="hover:text-sky-cyan transition">LinkedIn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-sky-cyan tracking-wide mb-3 font-montserrat-alternates uppercase">Resources</h4>
            <ul className="space-y-2 text-xs text-text-secondary font-montserrat">
              <li><a href="/CV.pdf" download="Muhammad Zaeem Resume.pdf" className="hover:text-sky-cyan transition">Resume</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t-2 border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs text-text-secondary font-montserrat">© {new Date().getFullYear()} M.Zaeem. All rights reserved.</p>
          <a
            href="#hero"
            className="p-2 rounded-lg border-2 border-slate-200 text-slate-light hover:border-sky-cyan hover:text-sky-cyan hover:bg-sky-cyan-light hover:-translate-y-1 transition"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}