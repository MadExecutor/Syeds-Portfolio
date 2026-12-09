import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — Project Case Study`,
    description: project.description,
  };
}

export default async function ProjectCaseStudy({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-study">
      <header className="case-study-header section-shell">
        <Link href="/#work" className="case-study-back">
          <ArrowLeft size={16} /> Back to selected work
        </Link>
        <span>PROJECT CASE STUDY / {project.number}</span>
      </header>

      <section className="case-study-hero section-shell">
        <div>
          <p className="case-study-kicker">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="case-study-lede">{project.overview}</p>
          <div className="case-study-actions">
            {project.url && (
              <a className="button button--light" href={project.url} target="_blank" rel="noreferrer">
                View live demo <ArrowUpRight size={16} />
              </a>
            )}
            {project.github && (
              <a className="case-study-github" href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
        <div className={`case-study-preview ${project.visual}`} aria-label={`${project.name} interface preview`}>
          <div className="visual-window">
            <div className="window-top">
              <i /><i /><i /><span>{project.name}</span>
            </div>
            <div className="window-content">
              <b>{project.number}</b>
              <span>{project.name}</span>
              <small>{project.status}</small>
              <div className="visual-bars"><i /><i /><i /></div>
            </div>
          </div>
          <span className="visual-index">INTERFACE PREVIEW</span>
        </div>
      </section>

      <section className="case-study-body section-shell">
        <article>
          <p className="case-study-label">01 / Project introduction</p>
          <h2>The problem and purpose</h2>
          <p>{project.problem}</p>
        </article>

        <article>
          <p className="case-study-label">02 / My role</p>
          <h2>Individual contribution</h2>
          <p>{project.role}</p>
        </article>

        <article>
          <p className="case-study-label">03 / Technology</p>
          <h2>Built with</h2>
          <div className="case-study-tech">
            {project.technologies.map((group) => (
              <div key={group.label}>
                <span>{group.label}</span>
                <div className="tag-list">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </article>

        <article>
          <p className="case-study-label">04 / Key features</p>
          <h2>What the product includes</h2>
          <div className="case-study-feature-grid">
            {project.features.map((feature, index) => (
              <div className="case-study-feature" key={feature}>
                <span>0{index + 1}</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </article>

        <article>
          <p className="case-study-label">05 / Development outcomes</p>
          <h2>What was accomplished</h2>
          <ul className="case-study-outcomes">
            {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </article>

        <article className="case-study-links">
          <p className="case-study-label">06 / Project links</p>
          <h2>Explore the work</h2>
          <div className="case-study-actions">
            {project.url && (
              <a className="button button--light" href={project.url} target="_blank" rel="noreferrer">
                Live demo <ArrowUpRight size={16} />
              </a>
            )}
            {project.github && (
              <a className="case-study-github" href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> Repository <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </article>
      </section>
    </main>
  );
}
