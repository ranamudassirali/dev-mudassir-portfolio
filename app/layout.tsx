import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rana Mudassir Ali — Software Engineer",
  description:
    "Software Engineer specializing in full-stack development, AI/ML, and agentic AI — enterprise apps, SaaS, RAG pipelines, .NET, Angular, Next.js, and Python.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML",
    "Agentic AI",
    "RAG",
    ".NET",
    "Angular",
    "Next.js",
    "Portfolio",
    "Rana Mudassir Ali",
  ],
  authors: [{ name: "Rana Mudassir Ali" }],
  openGraph: {
    title: "Rana Mudassir Ali — Software Engineer",
    description:
      "Software Engineer specializing in full-stack development, AI/ML, and agentic AI — enterprise apps, SaaS, RAG pipelines, .NET, Angular, Next.js, and Python.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
