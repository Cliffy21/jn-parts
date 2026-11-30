"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, Sparkles, X } from "lucide-react";
import Image from "next/image";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 12) {
        setVisible(true);
        setScrolled(false);
      } else if (currentScrollY < lastScrollY.current) {
        setVisible(true);
        setScrolled(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setVisible(false);
        setScrolled(true);
      }

      lastScrollY.current = currentScrollY;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom >= 160) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) {
      window.location.assign(id === "home" ? "/" : `/#${id}`);
      return;
    }
    const y = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: y, behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-in-out ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? "mt-3 max-w-[1360px] rounded-full border border-white/10 bg-[#08090B]/75 px-3 py-2 shadow-[0_18px_45px_rgba(0,0,0,0.4)] backdrop-blur-xl"
              : "max-w-[1400px] px-4 py-5 md:px-8"
          }`}
        >
          <nav className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="group relative z-10 -ml-2 flex items-center justify-center overflow-visible md:-ml-4"
              style={{ width: "210px" }}
              aria-label="Go to home section"
            >
              <div className="absolute inset-0 rounded-full bg-[#FF1616]/10 blur-[42px] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative flex w-full items-center justify-center">
                <Image
                  src="/1.png"
                  alt="JN Parts & Accessories"
                  width={400}
                  height={400}
                  className={`w-auto object-contain brightness-110 contrast-125 transition-all duration-500 ${
                    scrolled ? "h-10 scale-[1.85] lg:h-12" : "h-14 scale-[2.05] lg:h-16"
                  }`}
                  priority
                />
              </div>
            </button>

            <div className="hidden items-center gap-1 rounded-full border border-[#34373D] bg-[#111317]/80 px-2 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md lg:flex">
              {sections.map((s) => {
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToSection(s.id)}
                    className={`relative rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? "text-[#F7F8FD]"
                        : "text-[#A5A8AE] hover:text-[#F7F8FD]"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 -z-10 rounded-full bg-[#FF1616] shadow-[0_0_18px_rgba(255,22,22,0.35)]" />
                    )}
                    {s.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => scrollToSection("blog")}
                className="rounded-full border border-[#FF1616]/30 bg-gradient-to-r from-[#FF1616] to-[#D90F0F] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_16px_30px_rgba(255,22,22,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_35px_rgba(255,22,22,0.32)]"
              >
                Our Blog
              </button>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              className="rounded-xl border border-[#34373D] bg-[#111317]/80 p-3 text-[#F7F8FD] shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-colors hover:border-[#FF1616]/50 lg:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </nav>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-[#08090B]/95 backdrop-blur-xl transition-all duration-500 ${
          menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full min-h-0 flex-col p-6 sm:p-8">
          <div className="mb-10 flex shrink-0 items-center justify-between">
            <div className="-ml-2 flex items-center">
              <Image
                src="/1.png"
                alt="Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-[#34373D] bg-[#111317] p-3 text-[#F7F8FD]"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto border-y border-[#34373D] py-6">
            {sections.map((s) => (
              <button
                type="button"
                key={s.id}
                onClick={() => scrollToSection(s.id)}
                className="group flex items-center justify-between text-left text-2xl font-black text-[#F7F8FD]"
              >
                <span className={activeSection === s.id ? "text-[#FF1616]" : ""}>{s.label}</span>
                <ChevronRight className="h-6 w-6 shrink-0 text-[#FF1616] opacity-0 transition-all group-hover:opacity-100" />
              </button>
            ))}
          </nav>

          <div className="mt-6 flex shrink-0 flex-col gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("blog")}
              className="w-full rounded-2xl bg-gradient-to-r from-[#FF1616] to-[#D90F0F] py-4 text-base font-black uppercase tracking-[0.16em] text-white shadow-[0_16px_30px_rgba(255,22,22,0.22)] transition-colors"
            >
              Our Blog
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[#34373D] bg-[#111317] py-4 text-base font-bold uppercase tracking-[0.16em] text-[#F7F8FD] transition-colors hover:border-[#FF1616]/50 hover:bg-[#1a1d23]"
            >
              <Sparkles className="h-5 w-5 text-[#FF1616]" />
              Get a Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
}