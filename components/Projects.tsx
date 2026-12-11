"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "@/data/resume";
import { FiGithub, FiExternalLink } from "react-icons/fi";

type Filter = "all" | "ai-ml" | "fullstack" | "mobile";

const filters: { label: string; value: Filter }[] = [
  { label: "All",        value: "all"      },
  { label: "AI / ML",   value: "ai-ml"    },
  { label: "Full Stack", value: "fullstack" },
  { label: "Mobile",     value: "mobile"   },
];

const catLabel: Record<string, string> = {
  "ai-ml":     "AI / ML",
  fullstack:   "Full Stack",
  mobile:      "Mobile",
};

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState<Filter>("all");

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="section-label">// things I&apos;ve built</span>
          <h2 className="section-heading">Projects</h2>
          <div className="section-divider" />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className="font-mono text-xs px-4 py-2 rounded-md transition-all duration-200 cursor-pointer"
                style={
                  active === f.value
                    ? {
                        background: "var(--accent)",
                        color: "#0d0d0d",
                        border: "1px solid transparent",
                        fontWeight: 600,
                      }
                    : {
                        background: "var(--surface)",
                        color: "var(--muted)",
                        border: "1px solid var(--border)",
                      }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="dev-card p-5 flex flex-col h-full group"
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded shrink-0 whitespace-nowrap"
                    style={{
                      background: "var(--accent-dim)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-ring)",
                    }}
                  >
                    {catLabel[project.category]}
                  </span>
                  {project.subtitle && (
                    <span
                      className="font-mono text-xs text-right leading-snug min-w-0"
                      style={{ color: "var(--muted)" }}
                    >
                      {project.subtitle}
                    </span>
                  )}
                </div>

                <h3
                  className="text-base font-bold mb-1 transition-colors"
                  style={{ color: "var(--text)" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-1.5 mb-4 flex-1">
                  {project.bullets.map((b, j) => (
                    <li key={j} className="flex gap-2 text-sm leading-relaxed">
                      <span className="font-mono mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }}>
                        ▸
                      </span>
                      <span style={{ color: "var(--muted)" }}>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Tools */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tools.map((t) => (
                    <span key={t} className="skill-badge">{t}</span>
                  ))}
                </div>

                {/* Links */}
                {(project.links ?? []).length > 0 && (
                  <div
                    className="flex flex-wrap gap-4 pt-3"
                    style={{ borderTop: "1px solid var(--border-muted)" }}
                  >
                    {project.links!.map((link) => {
                      const isGithub = link.href.includes("github.com");
                      const Icon = isGithub ? FiGithub : FiExternalLink;
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-xs transition-colors"
                          style={{ color: "var(--muted)" }}
                          onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
                          }
                          onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
                          }
                        >
                          <Icon size={13} />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
