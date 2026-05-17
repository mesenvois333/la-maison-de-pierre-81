import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        background: "var(--ivory)",
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container-page" style={{ padding: "5rem 1.25rem", textAlign: "center" }}>
        <p
          className="display-xl accent"
          style={{
            color: "var(--terracotta-deep)",
            lineHeight: 1,
            fontWeight: 350,
          }}
        >
          404
        </p>
        <h1 className="display-lg" style={{ marginTop: "1rem" }}>
          Cette page semble s&apos;être perdue dans les vignes.
        </h1>
        <p style={{ marginTop: "1rem", color: "var(--ink-soft)" }}>
          Retournons à l&apos;accueil pour reprendre la visite.
        </p>
        <Link href="/" className="btn" style={{ marginTop: "2rem" }}>
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
