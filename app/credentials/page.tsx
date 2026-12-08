import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CredentialsExplorer from "@/components/CredentialsExplorer";
import { credentials } from "@/data/credentials";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Credentials & Recognition — Syed Muhammad",
  description:
    "Professional certifications, digital badges, and learning milestones from Syed Muhammad.",
};

export default function CredentialsPage() {
  return (
    <main className="credentials-page">
      <header className="credentials-header">
        <Link className="articles-wordmark" href="/" aria-label="Syed Muhammad home">SM<span>.</span></Link>
        <div className="articles-header-actions">
          <ThemeToggle />
          <Link className="articles-back" href="/"><ArrowLeft size={15} /> Portfolio</Link>
        </div>
      </header>
      <CredentialsExplorer records={credentials} />
      <footer className="credentials-footer section-shell">
        <Link className="articles-wordmark" href="/" aria-label="Syed Muhammad home">SM<span>.</span></Link>
        <span>LEARNING, PRACTICED OVER TIME</span>
        <span>© {new Date().getFullYear()} SYED MUHAMMAD</span>
      </footer>
    </main>
  );
}
