import Link from "next/link";
import { SITE } from "@/lib/site";

export function MobileCallBar() {
  const tel = SITE.phones[0].replace(/\s/g, "");
  return (
    <div
      aria-label="Actions rapides"
      className="mobile-call-bar"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 45,
        display: "flex",
        gap: "0.5rem",
        padding: "0.65rem 0.75rem calc(0.65rem + env(safe-area-inset-bottom, 0px))",
        background: "rgba(31,26,22,0.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 -6px 24px rgba(20,15,10,0.18)",
      }}
    >
      <a
        href={`tel:${tel}`}
        aria-label={`Appeler La Maison de Pierre au ${SITE.phones[0]}`}
        style={{
          flex: 1,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.45rem",
          padding: "0.85rem 1rem",
          borderRadius: 999,
          background: "var(--ochre)",
          color: "var(--ink)",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: "0.95rem",
          textDecoration: "none",
        }}
      >
        <span aria-hidden style={{ fontSize: "1rem" }}>☎</span>
        Appeler
      </a>
      <Link
        href="/contact"
        aria-label="Demander un devis"
        style={{
          flex: 1,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.45rem",
          padding: "0.85rem 1rem",
          borderRadius: 999,
          background: "transparent",
          color: "var(--ivory)",
          border: "1px solid rgba(255,255,255,0.45)",
          fontFamily: "var(--font-body)",
          fontWeight: 500,
          fontSize: "0.95rem",
          textDecoration: "none",
        }}
      >
        Devis
      </Link>
    </div>
  );
}
