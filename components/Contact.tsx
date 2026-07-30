"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personal } from "@/data/resume";
import { FiMail, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const contactItems = [
  {
    icon: FiMail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: personal.phone,
    href: `https://wa.me/${personal.phone.replace(/\D/g, "")}`,
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: personal.location,
    href: null,
  },
];

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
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
          <span className="section-label">// reach out</span>
          <h2 className="section-heading">Get In Touch</h2>
          <div className="section-divider" />
          <p className="text-sm max-w-md mx-auto" style={{ color: "var(--muted)" }}>
            I&apos;m open to new roles in AI/ML engineering, RAG systems, or full-stack
            development. My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                className="dev-card p-4 flex items-center gap-4"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--accent-dim)", border: "1px solid var(--accent-ring)" }}
                >
                  <item.icon size={16} style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <p className="font-mono text-xs mb-0.5" style={{ color: "var(--muted)" }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors"
                      style={{ color: "var(--text)" }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "var(--accent)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "var(--text)")
                      }
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                      {item.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className="pt-2 flex gap-3">
              {[
                { icon: FiGithub,   href: personal.github,   label: "GitHub"   },
                { icon: FiLinkedin, href: personal.linkedin,  label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: "var(--surface-2)",
                    border: "1px solid var(--border)",
                    color: "var(--muted)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-ring)";
                    (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                  }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="dev-card p-8 flex flex-col justify-center items-center text-center"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: "var(--accent-dim)", border: "1px solid var(--accent-ring)" }}
            >
              <FiMail size={22} style={{ color: "var(--accent)" }} />
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>
              Let&apos;s Work Together
            </h3>
            <p className="text-sm mb-7 leading-relaxed" style={{ color: "var(--muted)" }}>
              Actively seeking roles in AI/ML, RAG systems, or full-stack development.
              Let&apos;s build something great.
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="btn-primary w-full mb-3"
            >
              Send Me an Email
              <FiMail size={15} />
            </a>
            <a
              href={personal.resumePdf}
              download
              className="btn-outline w-full"
            >
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="text-center mt-20 pt-8"
        style={{ borderTop: "1px solid var(--border-muted)" }}
      >
        <p className="font-mono text-xs" style={{ color: "var(--subtle)" }}>
          Designed &amp; Built by{" "}
          <span style={{ color: "var(--accent)" }}>Rana Mudassir Ali</span>{" "}
          · {new Date().getFullYear()}
        </p>
      </motion.div>
    </section>
  );
}
