"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personal } from "@/data/resume";
import { FiCode, FiBriefcase, FiAward, FiCpu } from "react-icons/fi";

const stats = [
  { icon: FiAward,    value: "4.0",  label: "CGPA / 4.0",         sub: "BS Computer Science"       },
  { icon: FiCpu,      value: "6+",   label: "AI/ML Projects",      sub: "RAG, Agentic, LLMOps"      },
  { icon: FiBriefcase,value: "2",    label: "Work Experiences",    sub: "Internship + Own Product"  },
  { icon: FiCode,     value: "11+",  label: "Projects Shipped",    sub: "AI, Web & Mobile"          },
];

export default function About() {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="section-label">// about me</span>
          <h2 className="section-heading">About Me</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Left: bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Photo */}
            <div
              className="w-48 h-48 mx-auto md:mx-0 mb-8 rounded-xl overflow-hidden"
              style={{ border: "1px solid var(--border)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.png"
                alt="Rana Mudassir Ali"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Hi, I&apos;m{" "}
              <span style={{ color: "var(--accent)" }}>Rana Mudassir Ali</span>
            </h3>
            <p className="leading-relaxed mb-4 text-sm" style={{ color: "var(--muted)" }}>
              {personal.about}
            </p>
            <p className="leading-relaxed text-sm" style={{ color: "var(--muted)" }}>
              Currently completing my{" "}
              <span style={{ color: "var(--text)" }}>BS in Computer Science</span> at COMSATS
              University Islamabad, Sahiwal Campus. Recent roles include{" "}
              <span style={{ color: "var(--text)" }}>Full Stack Engineer at SSI</span>,{" "}
              <span style={{ color: "var(--text)" }}>AI/ML Engineer at Deep Cognitive Solutions</span>
              , and shipping products such as{" "}
              <span style={{ color: "var(--text)" }}>Medora Hub</span> and{" "}
              <span style={{ color: "var(--accent)" }}>ServiceOps AI</span>.
            </p>
          </motion.div>

          {/* Right: stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="dev-card p-5 text-center"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-3"
                  style={{ background: "var(--accent-dim)", border: "1px solid var(--accent-ring)" }}
                >
                  <s.icon size={17} style={{ color: "var(--accent)" }} />
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: "var(--accent)" }}>
                  {s.value}
                </div>
                <div className="text-xs font-semibold mb-0.5" style={{ color: "var(--text)" }}>
                  {s.label}
                </div>
                <div className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                  {s.sub}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
