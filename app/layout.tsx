import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rana Mudassir Ali — AI/ML Engineer",
  description:
    "Portfolio of Rana Mudassir Ali — AI/ML Engineer specializing in RAG pipelines, LLMOps, and full-stack development.",
  keywords: [
    "AI/ML Engineer",
    "RAG",
    "LangChain",
    "LangGraph",
    "Next.js",
    "Full-Stack",
    "Portfolio",
    "Rana Mudassir Ali",
  ],
  authors: [{ name: "Rana Mudassir Ali" }],
  openGraph: {
    title: "Rana Mudassir Ali — AI/ML Engineer",
    description:
      "Portfolio of Rana Mudassir Ali — AI/ML Engineer specializing in RAG pipelines, LLMOps, and full-stack development.",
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
