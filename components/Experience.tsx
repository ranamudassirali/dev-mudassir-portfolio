"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/data/resume";
import { FiCalendar, FiExternalLink } from "react-icons/fi";

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      className="py-24 px-6"
      style={{ background: "var(--surface)" }}
      ref={ref}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">// work history</span>
          <h2 className="section-heading">Experience</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 md:left-6 top-0 bottom-0 w-px"
            style={{ background: "var(--border)" }}
          />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.15 }}
                className="relative pl-14 md:pl-16"
              >
                {/* Dot */}
                <div
                  className="absolute left-3 md:left-5 top-5 w-2.5 h-2.5 rounded-full"
                  style={{
                    background: "var(--accent)",
                    border: "2px solid var(--bg)",
                    boxShadow: "0 0 0 2px var(--accent)",
                  }}
                />

                <div className="dev-card p-6">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                    <div>
                      <h3 className="text-base font-bold" style={{ color: "var(--text)" }}>
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium flex items-center gap-1 hover:underline"
                            style={{ color: "var(--accent)" }}
                          >
                            {exp.company} <FiExternalLink size={11} />
                          </a>
                        ) : (
                          <span className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                            {exp.company}
                          </span>
                        )}
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded"
                          style={{
                            color: "var(--muted)",
                            background: "var(--surface-2)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <div
                      className="flex items-center gap-1.5 font-mono text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      <FiCalendar size={11} />
                      {exp.period}
                    </div>
                  </div>

                  {exp.sections ? (
                    <div className="mt-4 space-y-6">
                      {exp.sections.map((section) => (
                        <div key={section.title}>
                          <h4
                            className="text-sm font-semibold mb-0.5"
                            style={{ color: "var(--text)" }}
                          >
                            {section.title}
                          </h4>
                          {section.subtitle && (
                            <p
                              className="font-mono text-xs mb-2"
                              style={{ color: "var(--accent)" }}
                            >
                              {section.subtitle}
                            </p>
                          )}
                          <ul className="space-y-2">
                            {section.bullets.map((b, j) => (
                              <li key={j} className="flex gap-2 text-sm leading-relaxed">
                                <span
                                  className="mt-1 flex-shrink-0 font-mono"
                                  style={{ color: "var(--accent)" }}
                                >
                                  ▸
                                </span>
                                <span style={{ color: "var(--muted)" }}>{b}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {section.tools.map((t) => (
                              <span key={t} className="skill-badge">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <ul className="mt-4 space-y-2">
                        {(exp.bullets ?? []).map((b, j) => (
                          <li key={j} className="flex gap-2 text-sm leading-relaxed">
                            <span
                              className="mt-1 flex-shrink-0 font-mono"
                              style={{ color: "var(--accent)" }}
                            >
                              ▸
                            </span>
                            <span style={{ color: "var(--muted)" }}>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div
                        className="flex flex-wrap gap-2 mt-5 pt-4"
                        style={{ borderTop: "1px solid var(--border-muted)" }}
                      >
                        {(exp.tools ?? []).map((t) => (
                          <span key={t} className="skill-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
