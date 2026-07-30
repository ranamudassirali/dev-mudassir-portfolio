"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/data/resume";

export default function Skills() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="py-24 px-6"
      style={{ background: "var(--surface)" }}
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">// tech stack</span>
          <h2 className="section-heading">Skills</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.08 + i * 0.07 }}
              className="dev-card p-5"
            >
              {/* Header */}
              <div
                className="flex items-center gap-2 mb-4 pb-3"
                style={{ borderBottom: "1px solid var(--border-muted)" }}
              >
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  ./
                </span>
                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 + i * 0.07 + j * 0.025 }}
                    className="skill-badge"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="dev-card p-5 mt-5"
        >
          <h3
            className="font-mono text-xs mb-3"
            style={{ color: "var(--accent)" }}
          >
            ./soft-skills
          </h3>
          <div className="flex flex-wrap gap-3">
            {["Communication", "Problem Solving", "Teamwork & Collaboration", "Research & Development"].map(
              (s) => (
                <span
                  key={s}
                  className="text-sm px-4 py-1.5 rounded-md"
                  style={{
                    background: "var(--surface-2)",
                    color: "var(--muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {s}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
