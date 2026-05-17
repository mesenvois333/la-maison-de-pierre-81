import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Ornament, OrnamentRule } from "@/components/Ornament";

export const metadata: Metadata = {
  title: "Contact & accès",
  description:
    "Contactez La Maison de Pierre à Vénès (81440) dans le Tarn — à 20 km de Castres, 25 km d'Albi, 95 km de Toulouse. Téléphones, plan d'accès et formulaire de demande.",
};

const OSM_EMBED_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${SITE.geo.longitude - 0.06}%2C${SITE.geo.latitude - 0.04}%2C${SITE.geo.longitude + 0.06}%2C${SITE.geo.latitude + 0.04}&layer=mapnik&marker=${SITE.geo.latitude}%2C${SITE.geo.longitude}`;

export default function ContactPage() {
  return (
    <>
      <section className="bg-warm-wash">
        <div className="container-page" style={{ padding: "5rem 1.25rem 3rem" }}>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <span className="tag">Nous contacter, nous situer</span>
              <h1 className="display-xl" style={{ marginTop: "1.5rem", maxWidth: "18ch" }}>
                Venez visiter,
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  le coup de cœur
                </span>
                <br />
                est assuré.
              </h1>
            </div>
            <div className="md:col-span-5">
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.05rem, 1.4vw, 1.3rem)",
                  fontWeight: 350,
                  lineHeight: 1.55,
                  color: "var(--ink-soft)",
                  letterSpacing: "-0.012em",
                }}
              >
                En plein Lautrécois, La Maison de Pierre se trouve
                à 20 km de Castres, 25 km d&apos;Albi et 95 km de Toulouse —
                au cœur de la campagne tarnaise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "2rem 1.25rem 6rem" }}>
          <div className="grid md:grid-cols-12 gap-10">
            {/* CONTACT INFO */}
            <aside
              className="md:col-span-4"
              style={{
                background: "var(--ivory-soft)",
                padding: "2.5rem",
                borderRadius: "16px",
                position: "relative",
              }}
            >
              <Ornament
                variant="lavender"
                tone="lavender"
                size={56}
                style={{
                  position: "absolute",
                  top: "1.25rem",
                  right: "1.5rem",
                  opacity: 0.5,
                }}
              />
              <p className="eyebrow">Adresse</p>
              <p
                className="display-md"
                style={{ marginTop: "1rem", lineHeight: 1.25 }}
              >
                {SITE.address.line1}
                <br />
                {SITE.address.postalCode} {SITE.address.city}
              </p>
              <p
                style={{
                  marginTop: "0.5rem",
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                }}
              >
                {SITE.address.region} · {SITE.address.area}
              </p>

              <hr className="divider" style={{ margin: "2rem 0", borderColor: "var(--border)" }} />

              <p className="eyebrow">Par téléphone</p>
              <div style={{ marginTop: "1rem" }}>
                {SITE.phones.map((p) => (
                  <p key={p} style={{ marginBottom: "0.4rem" }}>
                    <a
                      href={`tel:${p.replace(/\s/g, "")}`}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.4rem",
                        color: "var(--terracotta-deep)",
                        letterSpacing: "0.01em",
                      }}
                      className="uline"
                    >
                      {p}
                    </a>
                  </p>
                ))}
              </div>

              <hr className="divider" style={{ margin: "2rem 0", borderColor: "var(--border)" }} />

              <p className="eyebrow">Par courrier électronique</p>
              <p style={{ marginTop: "0.8rem" }}>
                <a
                  href={`mailto:${SITE.email}`}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                    color: "var(--ink)",
                  }}
                  className="uline"
                >
                  {SITE.email}
                </a>
              </p>

              <hr className="divider" style={{ margin: "2rem 0", borderColor: "var(--border)" }} />

              <p className="eyebrow">Suivez-nous</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0", lineHeight: 2 }}>
                <li>
                  <a href={SITE.social.facebookMain} target="_blank" rel="noopener noreferrer" className="uline">
                    Facebook · La Maison de Pierre
                  </a>
                </li>
                <li>
                  <a href={SITE.social.facebookDomain} target="_blank" rel="noopener noreferrer" className="uline">
                    Facebook · Le Domaine
                  </a>
                </li>
                <li>
                  <a href={SITE.social.mariagesNet} target="_blank" rel="noopener noreferrer" className="uline">
                    Notre fiche Mariages.net
                  </a>
                </li>
                <li>
                  <a href={SITE.social.abcsalles} target="_blank" rel="noopener noreferrer" className="uline">
                    Notre fiche ABC Salles
                  </a>
                </li>
              </ul>
            </aside>

            {/* FORM */}
            <div className="md:col-span-8">
              <p className="eyebrow">Demande de renseignements</p>
              <h2
                className="display-lg"
                style={{ marginTop: "0.9rem", maxWidth: "16ch" }}
              >
                Racontez-nous
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  votre projet.
                </span>
              </h2>
              <p
                style={{
                  marginTop: "1rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.65,
                  maxWidth: "52ch",
                }}
              >
                Quelques mots sur la nature de votre événement, vos dates et le nombre d&apos;invités,
                et nous reviendrons vers vous pour fixer une visite et un devis adaptés.
              </p>
              <div style={{ marginTop: "2.5rem" }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section style={{ background: "var(--ivory-soft)" }}>
        <div className="container-page" style={{ padding: "5rem 1.25rem" }}>
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-4">
              <Ornament variant="compass" tone="terracotta" size={42} style={{ marginBottom: "0.6rem", opacity: 0.85 }} />
              <p className="eyebrow">Plan d&apos;accès</p>
              <h2 className="display-lg" style={{ marginTop: "0.9rem", maxWidth: "12ch" }}>
                Vous êtes à
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  la campagne
                </span>
                ,
                <br />
                au grand air.
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: "2rem 0 0" }}>
                {SITE.distances.map((d) => (
                  <li
                    key={d.city}
                    style={{
                      borderTop: "1px solid var(--border)",
                      padding: "0.9rem 0",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.1rem",
                      }}
                    >
                      {d.city}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.85rem",
                        color: "var(--terracotta)",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {d.km} km
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${SITE.geo.latitude},${SITE.geo.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ marginTop: "2rem" }}
              >
                Itinéraire Google Maps →
              </a>
            </div>

            <div className="md:col-span-8">
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  background: "var(--linen)",
                  border: "1px solid var(--border)",
                  overflow: "hidden",
                  borderRadius: "16px",
                }}
              >
                <iframe
                  src={OSM_EMBED_SRC}
                  title="Plan d'accès à La Maison de Pierre"
                  style={{ width: "100%", height: "100%", border: 0 }}
                  loading="lazy"
                />
              </div>
              <p
                style={{
                  marginTop: "0.7rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.02em",
                  color: "var(--muted)",
                }}
              >
                {SITE.geo.latitude}°N · {SITE.geo.longitude}°E
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTRO IMAGE */}
      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "0 1.25rem 6rem" }}>
          <div
            className="relative reveal"
            style={{ aspectRatio: "21 / 9", overflow: "hidden", borderRadius: "16px" }}
          >
            <Image
              src="/images/mariages/mdp-55.jpg"
              alt="Vue aérienne du domaine et de son parc"
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
