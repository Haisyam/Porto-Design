"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function linkClass(isActive: boolean) {
  return `rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ${
    isActive
      ? "bg-neutral-950 text-white shadow-sm"
      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
  }`;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const currentSection = visibleSections[0];

        if (currentSection?.target.id) {
          setActiveHref(`#${currentSection.target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.4, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-neutral-200/80 bg-white/82 px-4 shadow-[0_10px_30px_rgba(10,10,10,0.06)] backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-4">
            <a
              href="#home"
              className="min-w-0 text-sm font-semibold tracking-[0.18em] text-neutral-950 uppercase sm:text-base"
            >
              Haisyam Desain Portfolio
            </a>

            <div className="hidden items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50/80 p-1 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={linkClass(activeHref === item.href)}
                  aria-current={activeHref === item.href ? "page" : undefined}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-950 transition-colors duration-300 hover:bg-neutral-100 md:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            >
              {isOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>

          <div
            id="mobile-nav"
            className={`overflow-hidden transition-all duration-300 md:hidden ${
              isOpen ? "max-h-80 pb-4 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-t border-neutral-200 pt-4">
              <div className="grid gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                      activeHref === item.href
                        ? "bg-neutral-950 text-white"
                        : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                    }`}
                    aria-current={activeHref === item.href ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-[0.2em] opacity-60">
                      0{navItems.findIndex((navItem) => navItem.href === item.href) + 1}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
