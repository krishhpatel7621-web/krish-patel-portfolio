import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1.25rem" }}>
        <span className="badge badge--lime">404 · Page Not Found</span>
        <h1 style={{ fontSize: "var(--text-4xl)" }}>This route doesn&apos;t exist in the studio archive.</h1>
        <p style={{ color: "var(--color-ink-muted)", maxWidth: "48ch" }}>
          Return to the homepage or explore the selected case studies across UI/UX, branding, print,
          and motion.
        </p>
        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn--blue">
            Back to Home
          </Link>
          <Link href="/work" className="btn btn--outline">
            Explore Selected Work
          </Link>
        </div>
      </div>
    </section>
  );
}
