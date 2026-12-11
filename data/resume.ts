export const personal = {
  name: "Rana Mudassir Ali",
  title: "Software Engineer",
  location: "Johar Town, Lahore, Pakistan",
  email: "ranamudassirali9@gmail.com",
  phone: "+92 342 4286880",
  github: "https://github.com/ranamudassirali",
  linkedin: "https://linkedin.com/in/ranamudassirali",
  portfolio: "#",
  resumePdf: "/Mudassir_Ali_Resume.pdf",
  about:
    "Software Engineer specializing in Full-Stack Development, AI/ML, and Agentic AI, with experience building enterprise applications, SaaS products, RAG pipelines, and intelligent automation systems. Proficient in .NET, Angular, Next.js, React, Python, and cloud technologies. Double Gold Medalist with a 4.0/4.0 CGPA and hackathon-winning experience, passionate about building scalable, secure, and AI-powered software solutions that deliver measurable business value.",
  typewriterStrings: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "Agentic AI Builder",
  ],
};

export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  type: string;
  bullets: string[];
  tools: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Engineer Intern",
    company: "Deep Cognitive Solutions",
    period: "March 2026 – July 2026",
    type: "Internship · Pakistan",
    bullets: [
      "Built a 28-document benchmark dataset from FHWA, WSDOT, EPA, NASA, GSA/CMS; benchmarked 4 parsers, selecting EdgeParse as primary — 83× faster than Docling.",
      "Designed LLM-assisted Q&A benchmark generator (Gemini + Pydantic) with fuzzy-match auto-fix achieving 100% passage-grounding across all 28 documents.",
      "Engineered hybrid retrieval pipeline (BM25 + Qwen3-Embedding + RRF + Qwen3-Reranker); improved Recall@3 from 95.5% → 98.8% and MRR from 0.867 → 0.958.",
      "Built LangGraph answer-generation pipeline; benchmarked 6 LLMs, achieving BERTScore F1=0.885 with 94% high-confidence responses across 331 queries.",
      "Implemented loop-based and tool-based Agentic RAG with chunk accumulation, structured JSON output, and query preservation across retrieval iterations.",
      "Conducted R&D on pgvector; confirmed hybrid search, RRF, and HNSW support; built MinHash + LSH duplicate detection PoC on PostgreSQL 16 + pgvector via Docker.",
      "Built multi-modal video event detection pipeline: Whisper (audio) + Vision LLMs (frame-level) for timestamped event extraction from MP4 video.",
      "Evaluated DeepInfra, Google Gemini Flash, and NVIDIA Vision APIs for collision/accident detection accuracy.",
    ],
    tools: [
      "Python",
      "LangGraph",
      "LangChain",
      "ChromaDB",
      "pgvector",
      "PostgreSQL",
      "Docker",
      "Qwen3-Embedding",
      "Qwen3-Reranker",
      "BERTScore",
      "Redis",
      "FFmpeg",
      "OpenCV",
      "Whisper",
      "DeepInfra",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Ace MRCP with Sami",
    companyUrl: "https://acemrcpwithsami.com",
    period: "January 2026 – Present",
    type: "Product · acemrcpwithsami.com",
    bullets: [
      "Built a full-stack MRCP exam prep platform with secure video streaming, adaptive Q-Bank (tutor/timed/mock/flashcard modes), and watermarked PDF delivery for UK medical licensing candidates.",
      "Built device fingerprinting, IP geolocation, 2-device limit enforcement, and suspicious login detection with real-time admin security dashboard.",
      "Implemented TUS resumable video uploads to Bunny CDN, PDF.js canvas watermarking, anti-screen-recording measures, and server-side API security with Supabase RLS.",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Bunny CDN",
      "PDF.js",
      "TUS Protocol",
      "Node.js",
    ],
  },
];

export type ProjectLink = { label: string; href: string };

export type ProjectItem = {
  title: string;
  subtitle?: string;
  description: string;
  bullets: string[];
  tools: string[];
  category: "ai-ml" | "fullstack" | "mobile";
  links?: ProjectLink[];
};

export const projects: ProjectItem[] = [
  {
    title: "ServiceOps AI",
    subtitle: "SSI Agent-A-Thon 2026",
    description:
      "Agentic operations command center for US field service SMBs (HVAC)",
    bullets: [
      "Multi-agent booking and dispatch recovery workflows with human approval gates, deterministic pricing/slot tools, and transactional Supabase RPC commits.",
      "Mission Control observability (agent steps, tool evidence, mock vs live LiteLLM), Phase 7 security controls, and global LLM budget ledger on Vercel.",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Zod",
      "LiteLLM",
      "OpenAI SDK",
      "Tailwind CSS",
      "Vitest",
      "Vercel",
    ],
    category: "ai-ml",
    links: [
      { label: "Live", href: "https://service-ops-ai.vercel.app/" },
      { label: "GitHub", href: "https://github.com/ranamudassirali/ServiceOps-AI" },
    ],
  },
  {
    title: "Medora Hub",
    subtitle: "Medical Exam Prep SaaS",
    description: "Full-stack exam prep platform for MRCP, USMLE, PLAB, and more",
    bullets: [
      "QBank (MCQs), HLS video lectures, watermarked books library, notes, mentorship, and per-exam progress tracking behind Auth.js + Cloudflare Turnstile.",
      "Turso (libSQL) data layer with R2/B2 asset delivery, signed video tokens via Cloudflare Worker, and Turso-aware query patterns for production cost control.",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Turso",
      "Auth.js",
      "Cloudflare R2",
      "Backblaze B2",
      "HLS.js",
      "PDF.js",
      "Resend",
    ],
    category: "fullstack",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/MedoraHub" },
    ],
  },
  {
    title: "WA Ad Bot",
    subtitle: "WhatsApp Automation",
    description: "WhatsApp ad bot with local web dashboard",
    bullets: [
      "Baileys-powered bot on a dedicated number: gradual group joins from link lists and broadcast of image/caption ads from a private source group or channel.",
      "Built-in safety limits (daily caps, active hours, random delays, auto-block on failures) and a browser dashboard for QR link, status, and queue control.",
    ],
    tools: ["Node.js", "Baileys", "Vanilla JS", "HTML", "Pino", "QRCode"],
    category: "fullstack",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/wa-ad-bot" },
    ],
  },
  {
    title: "Corinna AI",
    subtitle: "Final Year Project",
    description: "AI-driven Sales Agent & SaaS Platform",
    bullets: [
      "Built an AI-powered SaaS marketing platform with an automated sales representative for real-time customer engagement and lead generation.",
      "Integrated intelligent chatbot for FAQ handling, automated appointment scheduling, and secure payment processing via Stripe.",
    ],
    tools: [
      "Next.js", "TypeScript", "OpenAI API", "Prisma", "PostgreSQL",
      "Clerk", "Stripe", "Pusher", "Shadcn",
    ],
    category: "fullstack",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/corinna-test" },
    ],
  },
  {
    title: "MindMerge",
    subtitle: "Local RAG Academic AI Assistant",
    description: "100% offline RAG system for private document interaction",
    bullets: [
      "Developed a 100% offline RAG system for private document interaction.",
      "Built semantic search pipeline using LangChain + FAISS + Nomic embeddings; optimized local LLM inference via Ollama (TinyLlama) for source-aware answers with citations.",
    ],
    tools: [
      "Python", "Node.js", "LangChain", "FAISS", "Ollama",
      "TinyLlama", "CustomTkinter", "Express.js",
    ],
    category: "ai-ml",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/MindMerge-RAG-Assistant" },
    ],
  },
  {
    title: "Pakistan News Agent",
    subtitle: "Autonomous AI Editor + LLMOps Practice",
    description: "Reasoning-driven LangGraph agent for real-time news synthesis",
    bullets: [
      "Engineered a LangGraph agent using Gemini 2.5 Flash Lite with the ReAct paradigm for real-time news synthesis and dynamic tool-calling via SerpAPI.",
      "Extended with LLMOps practices: Docker + LiteLLM Proxy, virtual keys & cost tracking, model comparison, guardrails, memory chatbot, streaming, RAG chatbot, and FastAPI web chatbot.",
    ],
    tools: [
      "Python", "LangChain", "LangGraph", "Gemini API",
      "SerpAPI", "Docker", "LiteLLM", "FastAPI", "Tkinter",
    ],
    category: "ai-ml",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/Pakistan-News-Agent" },
    ],
  },
  {
    title: "Prompt Debugger",
    subtitle: "Groq Edition",
    description: "Visual web app to compare vague vs structured prompts side-by-side with real metadata",
    bullets: [
      "Run two prompts simultaneously and compare token usage, finish reason, and cost analysis with visual comparison bars.",
      "Achieved 74% token reduction on the same task — demonstrates structured prompt engineering with Groq's lightning-fast inference.",
    ],
    tools: ["Python", "Flask", "Groq API", "Vanilla JS", "CSS", "python-dotenv"],
    category: "ai-ml",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/prompt_engineering_llmops" },
    ],
  },
  {
    title: "LLMOps Practice",
    subtitle: "LiteLLM + Docker + FastAPI",
    description: "Hands-on LLMOps project covering the full production AI stack",
    bullets: [
      "Built Docker + LiteLLM Proxy setup with virtual keys, cost tracking dashboard, and model comparison across providers.",
      "Implemented guardrails, memory chatbot, streaming responses, RAG chatbot, and a full web chatbot with FastAPI.",
    ],
    tools: [
      "Python", "LiteLLM", "Groq", "Docker", "FastAPI",
      "PostgreSQL", "ChromaDB", "Sentence Transformers",
    ],
    category: "ai-ml",
    links: [
      { label: "GitHub", href: "https://github.com/ranamudassirali/llmops-practice" },
    ],
  },
  {
    title: "Ace MRCP with Sami",
    subtitle: "SaaS Platform",
    description: "Full-stack MRCP exam prep platform for UK medical licensing candidates",
    bullets: [
      "Secure video streaming with TUS resumable uploads to Bunny CDN, adaptive Q-Bank (tutor/timed/mock/flashcard modes), and watermarked PDF delivery.",
      "Device fingerprinting, IP geolocation, 2-device limit enforcement, suspicious login detection, and real-time admin security dashboard.",
    ],
    tools: ["Next.js", "TypeScript", "Supabase", "Bunny CDN", "PDF.js", "TUS Protocol", "Node.js"],
    category: "fullstack",
    links: [
      { label: "Live", href: "https://acemrcpwithsami.com/" },
      { label: "GitHub", href: "https://github.com/ranamudassirali/acemrcp" },
    ],
  },
  {
    title: "Digital Ecosystem Apps",
    subtitle: "Mobile App Suite",
    description: "Suite of mobile applications for donation management and community services",
    bullets: [
      "Donation App — Engineered a platform to facilitate secure and efficient financial donations between donors and receivers.",
      "Colony Care — Community-focused application connecting users with local service providers to streamline service requests.",
    ],
    tools: ["Kotlin", "Android Studio", "Firebase", "Room Database", "SQLite"],
    category: "mobile",
    links: [
      { label: "Donation App", href: "https://github.com/ranamudassirali/MyDonation" },
      { label: "Colony Care", href: "https://github.com/ranamudassirali/ColonyCare" },
    ],
  },
  {
    title: "Plant Disease Classification",
    subtitle: "Deep Learning",
    description: "CNN-based classifier to identify diseases in plant leaves",
    bullets: [
      "Developed a CNN-based classifier to identify diseases in plant leaves.",
      "Designed full preprocessing pipelines and image augmentation for enhanced model training and evaluation.",
    ],
    tools: ["Python", "TensorFlow", "OpenCV", "Google Colab"],
    category: "ai-ml",
    links: [],
  },
];

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "Kotlin", "C++", "C#"],
  },
  {
    title: "AI/ML & RAG",
    skills: [
      "LangChain",
      "LangGraph",
      "FAISS",
      "ChromaDB",
      "pgvector",
      "BM25",
      "Qwen3-Embedding",
      "Ollama",
      "Scikit-learn",
      "TensorFlow",
      "NumPy",
      "Pandas",
      "datasketch",
    ],
  },
  {
    title: "LLMOps",
    skills: [
      "LiteLLM",
      "Docker",
      "FastAPI",
      "Prompt Versioning",
      "Cost Tracking",
      "Guardrails",
      "Model Benchmarking",
    ],
  },
  {
    title: "Frontend",
    skills: ["Next.js", "React.js", "AngularJS"],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "ASP.NET Core", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["Supabase", "PostgreSQL", "pgvector", "SQL"],
  },
  {
    title: "Version Control",
    skills: [
      "Git",
      "GitHub",
      "GitHub Projects",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    title: "Tools",
    skills: ["Power BI", "n8n", "Docker", "FFmpeg", "OpenCV"],
  },
  {
    title: "Agile Methodologies & Cloud",
    skills: ["Agile", "Scrum", "GitHub Actions", "AWS", "Azure"],
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
};

export const education: EducationItem[] = [
  {
    degree: "BS Computer Science",
    institution: "COMSATS University Islamabad, Sahiwal Campus",
    period: "2022 – 2026",
    score: "4.0 / 4.0",
    scoreLabel: "CGPA",
  },
  {
    degree: "Intermediate (FSc)",
    institution: "Punjab College Okara",
    period: "",
    score: "93.8%",
    scoreLabel: "Score (1032/1100)",
  },
  {
    degree: "Matriculation",
    institution: "Govt. Higher Secondary School Renala Khurd",
    period: "",
    score: "92.6%",
    scoreLabel: "Score (1019/1100)",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year?: string;
};

export const certifications: Certification[] = [
  { title: "Claude Code in Action", issuer: "Anthropic", year: "April 2026" },
  { title: "Data Science Masterclass (Python)", issuer: "Udemy", year: "2025" },
  {
    title: "Generative AI Data Privacy and Safe Use for Developers",
    issuer: "Pluralsight",
  },
  {
    title: "Core Concepts of Generative AI for Developers",
    issuer: "Pluralsight",
  },
  { title: "Models and Parameters for Developers", issuer: "Pluralsight" },
  { title: "Agentic AI for Developers", issuer: "Pluralsight" },
  {
    title: "Vector Databases and Embeddings for Developers",
    issuer: "Pluralsight",
  },
  {
    title: "Prompt Engineering for Improved Performance",
    issuer: "Pluralsight",
  },
  { title: "Generative AI Models and Architecture", issuer: "Pluralsight" },
  {
    title: "Token Management and Memory in Claude Code",
    issuer: "Pluralsight",
  },
  { title: "C# Design Patterns", issuer: "Pluralsight" },
  { title: "C# 14 Foundations", issuer: "Pluralsight" },
];
