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
    <nav className="fixed top-0 w-full z-50 border-b border-sky-cyan bg-canvas/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-sky-cyan">&lt;/&gt;</span>
          <span className="text-sm font-semibold text-slate-light font-montserrat-alternates">M.Zaeem</span>
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          className="lg:hidden text-lg text-slate-light focus:outline-none"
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
              className="text-sm text-slate-subtle hover:text-slate-light transition duration-200 font-montserrat-alternates font-medium"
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
            className="text-xs font-medium px-3 py-2 rounded border border-sky-cyan text-sky-cyan hover:bg-sky-cyan/5 focus-visible:ring-2 focus-visible:ring-sky-cyan transition duration-200 font-montserrat-alternates"
          >
            Resume
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          ref={menuRef}
          className="lg:hidden border-t border-sky-cyan bg-canvas/50 py-4"
        >
          <div className="px-6 space-y-3 flex flex-col">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="text-sm text-slate-subtle hover:text-slate-light transition duration-200 py-2 font-montserrat-alternates font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="/CV.pdf"
              download="Muhammad Zaeem Resume.pdf"
              className="text-xs font-medium px-3 py-2 rounded border border-sky-cyan text-sky-cyan hover:bg-canvas/50 transition duration-200 w-fit mt-2 font-montserrat-alternates"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
