import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="case-study-not-found section-shell">
      <p>PROJECT / NOT FOUND</p>
      <h1>This case study is unavailable.</h1>
      <Link href="/#work">Back to selected work</Link>
    </main>
  );
}
