"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiArrowDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { personal } from "@/data/resume";

const socials = [
  { icon: FiGithub,    href: personal.github,                                    label: "GitHub"    },
  { icon: FiLinkedin,  href: personal.linkedin,                                  label: "LinkedIn"  },
  { icon: FiMail,      href: `mailto:${personal.email}`,                         label: "Email"     },
  { icon: FaWhatsapp,  href: `https://wa.me/${personal.phone.replace(/\D/g,"")}`,label: "WhatsApp"  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 text-center">
      {/* Subtle top gradient */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)", opacity: 0.4 }}
      />

      <div className="max-w-3xl w-full mx-auto">
        {/* Mono greeting */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-sm mb-5"
          style={{ color: "var(--accent)" }}
        >
          Hi, my name is
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-3"
          style={{ color: "var(--text)", letterSpacing: "-0.03em" }}
        >
          Rana Mudassir Ali.
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl font-bold mb-6 h-12"
          style={{ color: "var(--muted)" }}
        >
          <TypeAnimation
            sequence={personal.typewriterStrings.flatMap((s) => [s, 2200])}
            wrapper="span"
            speed={55}
            repeat={Infinity}
          />
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="flex items-center justify-center gap-2 text-sm mb-5"
          style={{ color: "var(--muted)" }}
        >
          <FiMapPin size={13} style={{ color: "var(--accent)" }} />
          {personal.location}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.32 }}
          className="text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10"
          style={{ color: "var(--muted)" }}
        >
          I build production-grade AI systems — RAG pipelines, agentic workflows,
          and full-stack SaaS products that ship to real users.
        </motion.p>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.38 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: "var(--surface)",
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
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.44 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary"
          >
            View My Work
          </button>
          <a href={`mailto:${personal.email}`} className="btn-outline">
            Get In Touch
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="font-mono text-xs" style={{ color: "var(--subtle)" }}>scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <FiArrowDown size={14} style={{ color: "var(--accent)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
