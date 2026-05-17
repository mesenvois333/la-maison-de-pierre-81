import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { OrnamentRule } from "@/components/Ornament";

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  letterSpacing: "0.06em",
  color: "var(--linen-deep)",
  marginBottom: "1.25rem",
};

export function Footer() {
  return (
    <footer
      className="bg-ink-wash"
      style={{ color: "var(--ivory)", marginTop: 0 }}
    >
      <div className="container-page" style={{ padding: "6rem 1.25rem 2rem" }}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Image
              src="/logo/logo-blanc.png"
              alt="La Maison de Pierre"
              width={4167}
              height={4167}
              sizes="220px"
              style={{
                width: 220,
                height: "auto",
                display: "block",
                marginLeft: "-1rem",
              }}
            />
            <p
              style={{
                marginTop: "1.25rem",
                color: "var(--linen-deep)",
                maxWidth: "34ch",
                lineHeight: 1.65,
              }}
            >
              Ancien corps de ferme restauré au cœur du Lautrécois,
              pensé pour les belles tablées, les fêtes de famille
              et les rendez-vous professionnels.
            </p>
            <p
              style={{
                marginTop: "1.5rem",
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                letterSpacing: "0.04em",
                color: "var(--ochre-light)",
              }}
            >
              Tarn · 81 · Occitanie
            </p>
          </div>

          <div className="md:col-span-3">
            <p style={LABEL_STYLE}>Nous trouver</p>
            <p style={{ color: "var(--ivory)", lineHeight: 1.7 }}>
              {SITE.address.line1}<br />
              {SITE.address.postalCode} {SITE.address.city}<br />
              {SITE.address.region}
            </p>
            <p style={{ marginTop: "1rem" }}>
              <a
                href={`mailto:${SITE.email}`}
                style={{ color: "var(--ivory)" }}
                className="hover:text-[var(--ochre-light)] transition-colors"
              >
                {SITE.email}
              </a>
            </p>
            {SITE.phones.map((p) => (
              <p key={p} style={{ marginTop: "0.2rem" }}>
                <a
                  href={`tel:${p.replace(/\s/g, "")}`}
                  style={{ color: "var(--ivory)" }}
                  className="hover:text-[var(--ochre-light)] transition-colors"
                >
                  {p}
                </a>
              </p>
            ))}
          </div>

          <div className="md:col-span-2">
            <p style={LABEL_STYLE}>Plan du site</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 2 }}>
              <li><Link href="/" className="hover:text-[var(--ochre-light)]">Accueil</Link></li>
              <li><Link href="/prestations" className="hover:text-[var(--ochre-light)]">Prestations</Link></li>
              <li><Link href="/galerie" className="hover:text-[var(--ochre-light)]">Galerie</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--ochre-light)]">Contact</Link></li>
              <li><Link href="/mentions-legales" className="hover:text-[var(--ochre-light)]">Mentions légales</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p style={LABEL_STYLE}>Retrouvez-nous</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 2 }}>
              <li>
                <a
                  href={SITE.social.mariagesNet}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ivory)" }}
                  className="hover:text-[var(--ochre-light)] transition-colors"
                >
                  Mariages.net ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.abcsalles}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ivory)" }}
                  className="hover:text-[var(--ochre-light)] transition-colors"
                >
                  ABC Salles ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.facebookMain}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ivory)" }}
                  className="hover:text-[var(--ochre-light)] transition-colors"
                >
                  Facebook · La Maison de Pierre ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE.social.facebookDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--ivory)" }}
                  className="hover:text-[var(--ochre-light)] transition-colors"
                >
                  Facebook · Le Domaine ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <OrnamentRule
          variant="fleuron"
          tone="ochre-light"
          size={26}
          width={280}
          style={{ marginTop: "4rem", marginBottom: "1.25rem", opacity: 0.7 }}
        />
        <div
          className="flex flex-col md:flex-row gap-3 md:justify-between"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.04em",
            color: "var(--muted-light)",
          }}
        >
          <p>© {new Date().getFullYear()} La Maison de Pierre — Tous droits réservés</p>
          <p>Vénès · Pouzaques · 43°44′N — 2°10′E</p>
        </div>
      </div>
    </footer>
  );
}
