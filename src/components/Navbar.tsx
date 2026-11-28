"use client";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    { name: "Home", path: "#hero" },
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Experience", path: "#experience" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-800/50 bg-dark-bg/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-accent-blue">&lt;/&gt;</span>
          <span className="text-sm font-semibold text-text-primary">M.Zaeem</span>
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          className="lg:hidden text-lg text-text-primary focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.path}
              className="text-sm text-text-secondary hover:text-text-primary transition duration-200"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Resume button */}
        <div className="hidden lg:block">
          <a
            href="/CV.pdf"
            download="Muhammad Zaeem Resume.pdf"
            className="text-xs font-medium px-3 py-2 rounded border border-slate-800 text-accent-blue hover:bg-slate-900/50 transition duration-200"
          >
            Resume
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          ref={menuRef}
          className="lg:hidden border-t border-slate-800/50 bg-dark-surface py-4"
        >
          <div className="px-6 space-y-3 flex flex-col">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="text-sm text-text-secondary hover:text-text-primary transition duration-200 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="/CV.pdf"
              download="Muhammad Zaeem Resume.pdf"
              className="text-xs font-medium px-3 py-2 rounded border border-slate-800 text-accent-blue hover:bg-slate-900/50 transition duration-200 w-fit mt-2"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
