import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { Ornament, OrnamentRule } from "@/components/Ornament";

const SPACES = [
  {
    title: "Grande salle 300 m²",
    cap: "jusqu'à 200 invités",
    img: "/images/mariages/mdp-15.jpg",
    alt: "Salle de réception aux murs en pierre et tables habillées",
  },
  {
    title: "Terrasse couverte",
    cap: "cocktail · vin d'honneur",
    img: "/images/mariages/mdp-04.jpg",
    alt: "Terrasse couverte avec bar en tonneaux de chêne",
  },
  {
    title: "Chapelle extérieure",
    cap: "cérémonie en plein air",
    img: "/images/mariages/mdp-30.jpg",
    alt: "Cérémonie laïque en extérieur avec chaises blanches",
  },
];

const EVENTS = [
  { k: "Mariages", img: "/images/events/mariages-rustic-aisle.jpg", alt: "Allée de cérémonie rustique avec guirlandes lumineuses et fleurs" },
  { k: "Séminaires", img: "/images/events/seminaire-conference.jpg", alt: "Intervenant face à un auditoire lors d'un séminaire d'entreprise" },
  { k: "Anniversaires", img: "/images/events/anniversaire-cake-candles.jpg", alt: "Gâteau d'anniversaire au chocolat avec bougies allumées" },
  { k: "Soirées d'entreprise", img: "/images/events/soiree-cocktail-toast.jpg", alt: "Coupes de champagne levées lors d'une soirée festive" },
];

const GALLERY_PREVIEW = [
  { src: "/images/mariages/mdp-22.jpg", alt: "Terrasse face à la campagne tarnaise" },
  { src: "/images/mariages/mdp-05.jpg", alt: "Cérémonie avec arche fleurie" },
  { src: "/images/mariages/mdp-01.jpg", alt: "Bar en tonneaux de chêne" },
  { src: "/images/mariages/mdp-21.jpg", alt: "Arche hexagonale et fauteuils en osier" },
  { src: "/images/mariages/mdp-25.jpg", alt: "Grille en fer forgé et lilas" },
  { src: "/images/mariages/mdp-41.jpg", alt: "Salon de jardin sur la terrasse" },
];

export default function Home() {
  return (
    <>
      {/* ━━━ HERO — cinematic full-bleed with gold monogram ━━━ */}
      <section
        style={{
          position: "relative",
          minHeight: "min(100vh, 980px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          marginTop: -132,
          paddingTop: 132,
        }}
      >
        <div className="hero-kenburns" aria-hidden>
          <Image
            src="/images/mariages/mdp-55.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 35%" }}
          />
        </div>
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(75% 60% at 50% 45%, rgba(20,15,10,0.45) 0%, rgba(20,15,10,0.65) 60%, rgba(20,15,10,0.85) 100%)",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(20,15,10,0.55) 0%, rgba(20,15,10,0.22) 28%, rgba(20,15,10,0.18) 60%, rgba(20,15,10,0.82) 100%)",
          }}
        />

        <div
          className="container-page relative hero-content"
          style={{
            padding: "3rem 1.25rem 5rem",
            color: "var(--ivory)",
            width: "100%",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.88)",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.85rem",
            }}
          >
            <Ornament variant="sprig-left" tone="ochre-light" size={44} style={{ opacity: 0.85 }} />
            Salle de réception · Tarn (81) · Lautrécois
            <Ornament variant="sprig-right" tone="ochre-light" size={44} style={{ opacity: 0.85 }} />
          </p>

          <div
            className="hero-monogram"
            style={{
              marginTop: "2.25rem",
              width: "min(320px, 60vw)",
              aspectRatio: "1 / 1",
              position: "relative",
              filter: "drop-shadow(0 14px 38px rgba(0,0,0,0.55))",
            }}
          >
            <Image
              src="/logo/logo-blanc.png"
              alt="La Maison de Pierre"
              fill
              priority
              sizes="(min-width: 768px) 320px, 60vw"
              style={{ objectFit: "contain" }}
            />
          </div>

          <h1
            className="display-xl hero-title"
            style={{
              marginTop: "1.5rem",
              color: "var(--ivory)",
              maxWidth: "18ch",
              textShadow: "0 6px 30px rgba(0,0,0,0.5)",
              fontWeight: 350,
            }}
          >
            <span className="accent" style={{ color: "var(--ochre-light)", fontStyle: "italic", fontWeight: 300 }}>
              Une maison
            </span>
            <br />
            pour vos plus belles fêtes.
          </h1>

          <p
            style={{
              marginTop: "1.75rem",
              maxWidth: "52ch",
              fontSize: "1.1rem",
              lineHeight: 1.65,
              color: "rgba(251,247,241,0.94)",
              textShadow: "0 2px 10px rgba(0,0,0,0.4)",
            }}
          >
            Ancien corps de ferme restauré, 300 m² climatisés, terrasse couverte
            et chapelle en plein air — pour vos mariages, séminaires
            et réceptions jusqu&apos;à 200 invités.
          </p>

          <div className="flex flex-wrap gap-3 justify-center" style={{ marginTop: "2.25rem" }}>
            <Link
              href="/contact"
              className="btn"
              style={{
                background: "var(--ochre)",
                color: "var(--ink)",
                borderColor: "var(--ochre)",
                padding: "1rem 1.8rem",
                fontSize: "0.98rem",
                boxShadow: "0 10px 30px rgba(200,146,59,0.35)",
              }}
            >
              Demander un devis
            </Link>
            <a
              href={`tel:${SITE.phones[0].replace(/\s/g, "")}`}
              className="btn btn-outline"
              style={{
                color: "var(--ivory)",
                borderColor: "rgba(255,255,255,0.75)",
                padding: "1rem 1.8rem",
                fontSize: "0.98rem",
              }}
            >
              {SITE.phones[0]}
            </a>
          </div>
        </div>

        <a
          href="#decouvrir"
          aria-label="Faire défiler vers le bas"
          className="hero-scroll-cue"
          style={{
            position: "absolute",
            bottom: "1.75rem",
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,255,255,0.85)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.66rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.55rem",
            textDecoration: "none",
          }}
        >
          <span>Découvrir</span>
          <span
            aria-hidden
            style={{
              display: "block",
              width: 1,
              height: 32,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)",
              transformOrigin: "top",
            }}
            className="hero-scroll-line"
          />
        </a>
      </section>

      <div id="decouvrir" aria-hidden style={{ height: 0 }} />

      {/* ━━━ QUICK FACTS BAR ━━━ */}
      <section style={{ background: "var(--ink)", color: "var(--ivory)" }}>
        <div
          className="container-page"
          style={{ padding: "1.5rem 1.25rem" }}
        >
          <div
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ gap: 0 }}
          >
            {[
              ["200", "invités max."],
              ["300 m²", "salle climatisée"],
              ["1", "chapelle extérieure"],
              ["20 km", "Albi · Castres"],
            ].map(([n, l], i) => (
              <div
                key={n}
                style={{
                  padding: "1rem 1.25rem",
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,0.12)" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 350,
                    fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)",
                    color: "var(--ivory)",
                    lineHeight: 1,
                  }}
                >
                  {n}
                </p>
                <p
                  style={{
                    marginTop: "0.4rem",
                    fontSize: "0.78rem",
                    color: "rgba(251,247,241,0.65)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ SPACES — photo-led 3-up ━━━ */}
      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "5rem 1.25rem 1rem" }}>
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
            style={{ marginBottom: "2.5rem" }}
          >
            <div>
              <Ornament variant="sprig" tone="terracotta" size={64} style={{ marginBottom: "1rem", opacity: 0.85 }} />
              <h2 className="display-lg" style={{ maxWidth: "18ch" }}>
                Nos espaces de réception.
              </h2>
            </div>
            <Link href="/prestations" className="btn btn-outline self-start">
              Toutes les prestations →
            </Link>
          </div>
        </div>

        <div className="container-page" style={{ padding: "0 1.25rem 5rem" }}>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {SPACES.map((s) => (
              <Link
                key={s.title}
                href="/prestations"
                aria-label={`${s.title} — découvrir`}
                className="group block"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "10px",
                  aspectRatio: "3 / 4",
                  background: "var(--linen)",
                  boxShadow: "0 1px 2px rgba(20,15,10,0.04)",
                  transition: "box-shadow 360ms ease, transform 360ms ease",
                }}
              >
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  style={{
                    objectFit: "cover",
                    transition: "transform 700ms cubic-bezier(0.2,0.8,0.2,1)",
                  }}
                  className="group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(20,15,10,0.78) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "1.5rem",
                    right: "1.5rem",
                    bottom: "1.5rem",
                    color: "var(--ivory)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(251,247,241,0.78)",
                    }}
                  >
                    {s.cap}
                  </p>
                  <h3
                    style={{
                      marginTop: "0.5rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                      lineHeight: 1.1,
                      color: "var(--ivory)",
                    }}
                  >
                    {s.title}
                  </h3>
                  <span
                    aria-hidden
                    className="space-cue"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      marginTop: "0.9rem",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--ochre-light)",
                    }}
                  >
                    Découvrir
                    <span className="space-cue-arrow" aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ EVENTS — 4-up photo grid ━━━ */}
      <section style={{ background: "var(--ivory-soft)" }}>
        <div className="container-page" style={{ padding: "5rem 1.25rem" }}>
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
            style={{ marginBottom: "2.5rem" }}
          >
            <div>
              <Ornament variant="lavender" tone="lavender" size={42} style={{ marginBottom: "0.6rem", opacity: 0.9 }} />
              <h2 className="display-lg" style={{ maxWidth: "20ch" }}>
                Une maison pour chaque occasion.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {EVENTS.map((e) => (
              <Link
                key={e.k}
                href="/prestations"
                className="group"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "8px",
                  aspectRatio: "1 / 1",
                  background: "var(--linen)",
                }}
              >
                <Image
                  src={e.img}
                  alt={e.alt}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  style={{
                    objectFit: "cover",
                    transition: "transform 700ms cubic-bezier(0.2,0.8,0.2,1)",
                  }}
                  className="group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(20,15,10,0.7) 100%)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "1rem",
                    bottom: "0.9rem",
                    color: "var(--ivory)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "clamp(1rem, 1.6vw, 1.25rem)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {e.k}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ GALLERY STRIP ━━━ */}
      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "5rem 1.25rem 2rem" }}>
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
            style={{ marginBottom: "2.5rem" }}
          >
            <div>
              <Ornament variant="wheat" tone="ochre" size={42} style={{ marginBottom: "0.6rem", opacity: 0.9 }} />
              <h2 className="display-lg" style={{ maxWidth: "20ch" }}>
                La maison en images.
              </h2>
            </div>
            <Link href="/galerie" className="btn btn-outline self-start">
              Voir la galerie →
            </Link>
          </div>
        </div>

        <div className="container-page" style={{ padding: "0 1.25rem 5rem" }}>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-3">
            {GALLERY_PREVIEW.map((p) => (
              <Link
                key={p.src}
                href="/galerie"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "6px",
                  aspectRatio: "1 / 1",
                  background: "var(--linen)",
                }}
                className="group"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 16vw, 45vw"
                  style={{
                    objectFit: "cover",
                    transition: "transform 600ms ease",
                  }}
                  className="group-hover:scale-[1.06]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ FEATURES BAND ━━━ */}
      <section style={{ background: "var(--ivory-soft)" }}>
        <div className="container-page" style={{ padding: "5rem 1.25rem" }}>
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                k: "Cuisine professionnelle",
                v: "Feux, four, frigos, congélateurs, plonge — équipée pour traiteurs et restaurateurs.",
              },
              {
                k: "Chambre froide",
                v: "Livraisons anticipées et conservation simplifiée pour le lendemain.",
              },
              {
                k: "Parkings & camping-cars",
                v: "Grands parkings sur place et aire de camping-cars pour vos invités.",
              },
            ].map((it) => (
              <div
                key={it.k}
                style={{
                  paddingTop: "1.5rem",
                  borderTop: "2px solid var(--ink)",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "1.3rem",
                    lineHeight: 1.2,
                    color: "var(--ink)",
                  }}
                >
                  {it.k}
                </p>
                <p
                  style={{
                    marginTop: "0.75rem",
                    color: "var(--ink-soft)",
                    lineHeight: 1.6,
                    fontSize: "0.95rem",
                  }}
                >
                  {it.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ LOCATION ━━━ */}
      <section
        style={{
          position: "relative",
          background: "var(--ink)",
          color: "var(--ivory)",
          overflow: "hidden",
        }}
      >
        <Image
          src="/images/mariages/mdp-22.jpg"
          alt="Terrasse face à la campagne tarnaise"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", opacity: 0.32 }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(20,15,10,0.92) 0%, rgba(20,15,10,0.6) 60%, rgba(20,15,10,0.35) 100%)",
          }}
        />
        <div
          className="container-page relative"
          style={{ padding: "6rem 1.25rem" }}
        >
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-6">
              <Ornament variant="compass" tone="ochre-light" size={36} style={{ marginBottom: "1rem", opacity: 0.9 }} />
              <h2 className="display-lg" style={{ color: "var(--ivory)" }}>
                Au cœur du Tarn,
                <br />à 20&nbsp;km d&apos;Albi.
              </h2>
              <p
                style={{
                  marginTop: "1.5rem",
                  color: "rgba(251,247,241,0.82)",
                  lineHeight: 1.65,
                  maxWidth: "46ch",
                }}
              >
                {SITE.address.line1}, {SITE.address.postalCode} {SITE.address.city} —
                centre géographique du département,
                à moins de 5 km d&apos;hôtels, gîtes et chambres d&apos;hôtes pour vos invités.
              </p>
              <Link
                href="/contact"
                className="btn"
                style={{
                  marginTop: "2rem",
                  background: "var(--ochre)",
                  borderColor: "var(--ochre)",
                  color: "var(--ink)",
                }}
              >
                Plan d&apos;accès →
              </Link>
            </div>

            <div className="md:col-span-6">
              <div className="grid grid-cols-3">
                {SITE.distances.map((d, i) => (
                  <div
                    key={d.city}
                    style={{
                      padding: "1.5rem 1.25rem",
                      borderRight:
                        i < SITE.distances.length - 1
                          ? "1px solid rgba(255,255,255,0.16)"
                          : "none",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 350,
                        fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
                        color: "var(--ochre-light)",
                        lineHeight: 1,
                      }}
                    >
                      {d.km}
                      <span
                        style={{
                          fontSize: "0.45em",
                          marginLeft: "0.2em",
                          color: "rgba(226,182,105,0.7)",
                        }}
                      >
                        km
                      </span>
                    </p>
                    <p
                      style={{
                        marginTop: "0.6rem",
                        color: "var(--ivory)",
                        fontFamily: "var(--font-body)",
                        fontWeight: 500,
                        fontSize: "0.95rem",
                      }}
                    >
                      {d.city}
                    </p>
                    <p
                      style={{
                        marginTop: "0.15rem",
                        color: "rgba(251,247,241,0.55)",
                        fontSize: "0.72rem",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {d.postal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━ CTA ━━━ */}
      <section style={{ background: "var(--ivory)" }}>
        <div
          className="container-page"
          style={{ padding: "6rem 1.25rem", textAlign: "center" }}
        >
          <OrnamentRule variant="fleuron" tone="terracotta" size={32} width={320} style={{ marginBottom: "2rem" }} />
          <h2
            className="display-lg"
            style={{
              maxWidth: "22ch",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Visitez la maison.
          </h2>
          <p
            style={{
              marginTop: "1.25rem",
              color: "var(--ink-soft)",
              maxWidth: "48ch",
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.65,
            }}
          >
            La meilleure façon de se rendre compte des volumes et de l&apos;atmosphère.
            Sur rendez-vous, en quelques minutes.
          </p>
          <div
            className="flex flex-wrap gap-3 justify-center"
            style={{ marginTop: "2rem" }}
          >
            <Link href="/contact" className="btn">
              Réserver une visite
            </Link>
            <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="btn btn-outline">
              {SITE.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
