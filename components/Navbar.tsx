"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "@/data/resume";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Skills",     href: "#skills" },
  { label: "Education",  href: "#education" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState("");
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      for (const { href } of [...navLinks].reverse()) {
        const el = document.getElementById(href.slice(1));
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(href.slice(1));
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13,13,13,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #1f1f1f" : "none",
        padding: scrolled ? "12px 0" : "20px 0",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-base font-semibold cursor-pointer"
          style={{ color: "var(--accent)" }}
        >
          &lt;RMA /&gt;
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => scrollTo(href)}
                className="text-sm font-medium transition-colors cursor-pointer"
                style={{
                  color: active === href.slice(1) ? "var(--accent)" : "var(--muted)",
                  fontFamily: active === href.slice(1) ? undefined : undefined,
                }}
              >
                {active === href.slice(1) && (
                  <span className="font-mono mr-1" style={{ color: "var(--accent)", opacity: 0.6 }}>
                    ./
                  </span>
                )}
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Resume */}
        <div className="hidden md:flex">
          <a
            href={personal.resumePdf}
            download
            className="btn-outline flex items-center gap-2 text-xs px-4 py-2"
          >
            <FiDownload size={13} />
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden transition-colors"
          style={{ color: "var(--muted)" }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
          >
            <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-4">
              {navLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="text-left text-sm font-medium transition-colors"
                  style={{ color: active === href.slice(1) ? "var(--accent)" : "var(--muted)" }}
                >
                  {label}
                </button>
              ))}
              <a
                href={personal.resumePdf}
                download
                className="btn-outline text-sm px-4 py-2 w-fit flex items-center gap-2"
              >
                <FiDownload size={13} /> Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
