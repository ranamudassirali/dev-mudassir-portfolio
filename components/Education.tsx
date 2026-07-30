"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education, certifications } from "@/data/resume";
import { FiBook, FiAward } from "react-icons/fi";

export default function Education() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">// background</span>
          <h2 className="section-heading">Education & Certifications</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 mb-6"
            >
              <FiBook size={16} style={{ color: "var(--accent)" }} />
              <h3 className="text-base font-bold" style={{ color: "var(--text)" }}>
                Education
              </h3>
            </motion.div>

            <div className="relative space-y-4">
              <div
                className="absolute left-[7px] top-2 bottom-2 w-px"
                style={{ background: "var(--border)" }}
              />

              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
                  className="relative pl-8"
                >
                  <div
                    className="absolute left-1 top-4 w-3 h-3 rounded-full"
                    style={{
                      background: "var(--accent)",
                      border: "2px solid var(--bg)",
                    }}
                  />
                  <div className="dev-card p-4">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                          {edu.degree}
                        </p>
                        <p className="font-mono text-xs mt-0.5" style={{ color: "var(--accent)" }}>
                          {edu.institution}
                        </p>
                        {edu.period && (
                          <p className="font-mono text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                            {edu.period}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold" style={{ color: "var(--accent)" }}>
                          {edu.score}
                        </div>
                        <div className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                          {edu.scoreLabel}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 mb-6"
            >
              <FiAward size={16} style={{ color: "var(--accent)" }} />
              <h3 className="text-base font-bold" style={{ color: "var(--text)" }}>
                Certifications
              </h3>
            </motion.div>

            <div
              className="space-y-2 max-h-[480px] overflow-y-auto pr-1"
              style={{ scrollbarWidth: "thin" }}
            >
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.35, delay: 0.2 + i * 0.05 }}
                  className="dev-card p-3.5 flex items-start gap-3"
                >
                  <span
                    className="font-mono text-xs w-6 text-right flex-shrink-0 mt-0.5"
                    style={{ color: "var(--subtle)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug" style={{ color: "var(--text)" }}>
                      {cert.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded"
                        style={{
                          background: "var(--accent-dim)",
                          color: "var(--accent)",
                          border: "1px solid var(--accent-ring)",
                        }}
                      >
                        {cert.issuer}
                      </span>
                      {cert.year && (
                        <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                          {cert.year}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
