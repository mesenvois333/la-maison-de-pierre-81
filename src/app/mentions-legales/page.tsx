import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site La Maison de Pierre.",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <section style={{ background: "var(--ivory)", minHeight: "60vh" }}>
      <div className="container-page" style={{ padding: "5rem 1.25rem", maxWidth: 880 }}>
        <p className="eyebrow">Informations légales</p>
        <h1 className="display-lg" style={{ marginTop: "0.9rem" }}>Mentions légales</h1>

        <div style={{ marginTop: "3rem", color: "var(--ink-soft)", lineHeight: 1.75 }}>
          <h2 className="display-md" style={{ marginTop: "2rem", color: "var(--ink)" }}>
            Éditeur du site
          </h2>
          <p style={{ marginTop: "0.8rem" }}>
            {SITE.name}
            <br />
            {SITE.address.line1} — {SITE.address.postalCode} {SITE.address.city}
            <br />
            {SITE.address.region}, France
            <br />
            Téléphone&nbsp;: {SITE.phones.join(" / ")}
            <br />
            Email&nbsp;: {SITE.email}
          </p>

          <h2 className="display-md" style={{ marginTop: "2.5rem", color: "var(--ink)" }}>
            Hébergement
          </h2>
          <p style={{ marginTop: "0.8rem" }}>
            Le site est hébergé par un prestataire tiers conformément aux dispositions
            de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique.
          </p>

          <h2 className="display-md" style={{ marginTop: "2.5rem", color: "var(--ink)" }}>
            Propriété intellectuelle
          </h2>
          <p style={{ marginTop: "0.8rem" }}>
            L&apos;ensemble du contenu de ce site (textes, images, vidéos, identité graphique)
            est protégé par le droit d&apos;auteur. Toute reproduction, totale ou partielle,
            est interdite sans autorisation préalable.
          </p>

          <h2 className="display-md" style={{ marginTop: "2.5rem", color: "var(--ink)" }}>
            Crédits photographiques
          </h2>
          <p style={{ marginTop: "0.8rem" }}>
            Certaines photographies illustratives proviennent de banques d&apos;images
            libres de droits (Unsplash) ; les autres sont la propriété de La Maison de Pierre.
          </p>

          <h2 className="display-md" style={{ marginTop: "2.5rem", color: "var(--ink)" }}>
            Données personnelles
          </h2>
          <p style={{ marginTop: "0.8rem" }}>
            Les informations collectées via le formulaire de contact servent
            uniquement à répondre à votre demande. Conformément au RGPD,
            vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression
            de vos données en nous contactant à {SITE.email}.
          </p>
        </div>
      </div>
    </section>
  );
}
