"use client";

import { useState } from "react";

const links = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Blog", href: "#blog" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-[#171513]/10 bg-[#F5F0E8]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        
        {/* Logo */}
          <a
            href="#"
            className="text-lg font-bold tracking-[0.12em]"
          >
            <span className="text-[#171513]">ESME</span>{" "}
            <span className="text-[#8A6047]">VERA</span>
          </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm transition hover:text-[#8A6047]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              setMenuOpen((prev) => !prev);
            }}
            className="relative z-[100] flex h-12 w-12 touch-manipulation items-center justify-center rounded-full border border-[#171513] bg-[#F5F0E8] md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span className="text-2xl leading-none">×</span>
            ) : (
              <span className="flex flex-col gap-1.5">
                <span className="block h-[1.5px] w-5 bg-[#171513]" />
                <span className="block h-[1.5px] w-5 bg-[#171513]" />
                <span className="block h-[1.5px] w-5 bg-[#171513]" />
              </span>
            )}
          </button>
      </nav>
      {/* Mobile navigation */}
      {menuOpen && (
        <div className="relative z-[99] border-t border-[#171513]/10 bg-[#F5F0E8] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block cursor-pointer text-lg text-[#171513] transition hover:text-[#8A6047]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
)}
    </header>
  );
}