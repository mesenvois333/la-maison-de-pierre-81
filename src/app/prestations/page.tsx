import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Ornament, OrnamentRule } from "@/components/Ornament";
import { Faq, type FaqItem } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Prestations & espaces",
  description:
    "Salle climatisée de 300 m², terrasse couverte, chapelle extérieure, cuisine professionnelle et chambre froide — toutes les prestations de La Maison de Pierre pour vos événements jusqu'à 200 personnes.",
};

const FEATURES = [
  {
    title: "Salle de 300 m²",
    sub: "Climatisée · meublée · modulable",
    body: "Chaises et tables rondes ou rectangulaires pour accueillir jusqu'à 200 personnes assises, en repas, cocktail dînatoire ou conférence.",
  },
  {
    title: "Terrasse couverte",
    sub: "Ombragée · ouverte sur le jardin",
    body: "Une transition douce entre l'intérieur et le grand air — idéale pour le vin d'honneur, la pause séminaire ou les dîners d'été.",
  },
  {
    title: "Chapelle extérieure",
    sub: "Cérémonie · plein air",
    body: "Un espace à ciel ouvert pour vos cérémonies laïques et religieuses, au cœur de la campagne tarnaise.",
  },
  {
    title: "Cuisine professionnelle",
    sub: "Entièrement équipée",
    body: "Feux, four, frigos, congélateurs, plonge — un outil de travail pensé pour les traiteurs et restaurateurs.",
  },
  {
    title: "Chambre froide",
    sub: "Livraisons & conservation",
    body: "Pour anticiper l'arrivée de vos fournitures et conserver les produits du lendemain en toute sérénité.",
  },
  {
    title: "Parkings & aire camping-cars",
    sub: "Nouveau · grand confort",
    body: "De grands parkings et une nouvelle aire de camping-cars à disposition de vos invités, à quelques pas de la salle.",
  },
];

const EVENTS = [
  ["Mariages", "Cérémonie, vin d'honneur, dîner, soirée dansante."],
  ["Anniversaires", "Repas, buffets, soirées entre proches."],
  ["Baptêmes & communions", "Réceptions familiales dans un cadre champêtre."],
  ["Séminaires d'entreprise", "Conférences, formations, journées d'études."],
  ["Cocktails & buffets dînatoires", "Soirées d'entreprise, lancements, afterworks."],
  ["Réunions & conférences", "De petits comités jusqu'à 200 participants."],
];

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Quelle est la capacité maximale de la salle ?",
    a: `La grande salle de ${SITE.hallSurface} m² peut accueillir jusqu'à ${SITE.capacity} personnes assises pour un repas, et davantage en configuration cocktail. Tables rondes ou rectangulaires sont à disposition selon votre plan de salle.`,
  },
  {
    q: "Où se trouve La Maison de Pierre exactement ?",
    a: `Nous sommes à ${SITE.address.line1}, ${SITE.address.postalCode} ${SITE.address.city}, en plein cœur du ${SITE.address.area} dans le Tarn. Comptez 20 km depuis Castres, 25 km depuis Albi et environ 95 km depuis Toulouse.`,
  },
  {
    q: "Peut-on organiser une cérémonie laïque ou religieuse sur place ?",
    a: "Oui. Une chapelle extérieure à ciel ouvert est aménagée dans le parc pour accueillir vos cérémonies laïques ou religieuses, au cœur de la campagne tarnaise.",
  },
  {
    q: "Le traiteur est-il imposé ?",
    a: "Non. Vous êtes libre de choisir votre traiteur. La cuisine professionnelle est équipée (feux, four, frigos, congélateurs, plonge) et la chambre froide permet aux traiteurs d'anticiper leurs livraisons et de conserver les produits du lendemain. Nous pouvons aussi vous mettre en relation avec une liste de partenaires de confiance.",
  },
  {
    q: "La salle est-elle climatisée ?",
    a: `Oui, l'intégralité des ${SITE.hallSurface} m² de salle est climatisée pour le confort de vos invités, en toutes saisons.`,
  },
  {
    q: "Y a-t-il un parking et des solutions d'hébergement à proximité ?",
    a: "De grands parkings sur place ainsi qu'une aire dédiée aux camping-cars sont à disposition de vos invités. Hôtels, gîtes et chambres d'hôtes se trouvent à moins de 5 km autour du domaine.",
  },
  {
    q: "Comment obtenir un devis et visiter le lieu ?",
    a: `Le plus simple est de nous contacter par téléphone au ${SITE.phones[0]} ou via le formulaire de la page Contact. Nous organisons les visites sur rendez-vous et vous proposons un devis adapté à votre événement. Réponse sous 48 h.`,
  },
];

export default function PrestationsPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-warm-wash">
        <div className="container-page" style={{ padding: "5rem 1.25rem 3rem" }}>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <span className="tag">Prestations</span>
              <h1 className="display-xl" style={{ marginTop: "1.5rem", maxWidth: "18ch" }}>
                Le lieu idéal
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  pour célébrer
                </span>
                <br />
                tous vos événements.
              </h1>
            </div>
            <div className="md:col-span-5">
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
                  fontWeight: 350,
                  lineHeight: 1.55,
                  color: "var(--ink-soft)",
                  letterSpacing: "-0.012em",
                }}
              >
                Bâtisse en pierres et charpentes apparentes, La Maison de Pierre
                vous accueille pour allier <em className="serif">charme et convivialité</em>.
                Pour vos repas d&apos;anniversaires, mariages, baptêmes, réunions
                d&apos;entreprise, cocktails ou buffets dînatoires.
              </p>
            </div>
          </div>
        </div>

        <div className="container-page" style={{ paddingBottom: "5rem" }}>
          <div
            className="relative reveal"
            style={{ aspectRatio: "21 / 9", overflow: "hidden", borderRadius: "16px" }}
          >
            <Image
              src="/images/mariages/mdp-15.jpg"
              alt="Salle de réception aux murs en pierre et tables habillées"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ background: "var(--ivory-soft)" }}>
        <div className="container-page" style={{ padding: "7rem 1.25rem" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <Ornament variant="sprig" tone="terracotta" size={72} style={{ marginBottom: "1rem", opacity: 0.85 }} />
            <p className="eyebrow">En pleine verdure, tout le confort</p>
            <h2 className="display-lg" style={{ marginTop: "0.9rem" }}>
              Ce que vous trouverez sur place
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="reveal"
                style={{
                  padding: "2.25rem 1.75rem",
                  background: "var(--paper)",
                  border: "1px solid var(--border-soft)",
                  borderRadius: "14px",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--terracotta)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {f.sub}
                </span>
                <h3
                  className="display-md"
                  style={{ marginTop: "0.6rem", fontWeight: 400 }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    marginTop: "0.9rem",
                    color: "var(--ink-soft)",
                    lineHeight: 1.65,
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL BLOCK */}
      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "6rem 1.25rem" }}>
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-6 relative">
              <div
                className="relative overflow-hidden reveal"
                style={{
                  aspectRatio: "4 / 5",
                  borderRadius: "14px",
                }}
              >
                <Image
                  src="/images/mariages/mdp-22.jpg"
                  alt="Terrasse couverte ouverte sur la campagne tarnaise"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <Ornament variant="lavender" tone="lavender" size={42} style={{ marginBottom: "0.5rem", opacity: 0.85 }} />
              <p className="eyebrow">Vos partenaires</p>
              <h2 className="display-lg" style={{ marginTop: "0.9rem" }}>
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  Bien entourés,
                </span>
                <br />
                pour ne penser qu&apos;à profiter.
              </h2>
              <p
                style={{
                  marginTop: "1.75rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.7,
                }}
              >
                Si vous le souhaitez, nous mettons à votre disposition
                une <em className="serif">liste de partenaires</em> de confiance pour vous
                aider à orchestrer votre événement&nbsp;: fleuristes,
                traiteurs, sonorisation, animation, photographes, organisation…
              </p>
              <p
                style={{
                  marginTop: "1.25rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.7,
                }}
              >
                Une équipe d&apos;artisans locaux, choisis pour leur savoir-faire,
                et qui connaissent parfaitement les lieux.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS LIST */}
      <section style={{ background: "var(--ivory-soft)" }}>
        <div className="container-page" style={{ padding: "6rem 1.25rem" }}>
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <Ornament variant="wheat" tone="ochre" size={42} style={{ marginBottom: "0.5rem", opacity: 0.85 }} />
              <p className="eyebrow">Toutes les occasions</p>
              <h2 className="display-lg" style={{ marginTop: "0.9rem", maxWidth: "12ch" }}>
                Pour chaque
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  rendez-vous
                </span>
                .
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {EVENTS.map(([k, v]) => (
                  <li
                    key={k}
                    style={{
                      borderTop: "1px solid var(--border)",
                      padding: "1.5rem 0",
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      alignItems: "baseline",
                      gap: "2rem",
                    }}
                  >
                    <span
                      className="display-md"
                      style={{ color: "var(--ink)", minWidth: "12rem" }}
                    >
                      {k}
                    </span>
                    <span style={{ color: "var(--muted)", lineHeight: 1.5 }}>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "6rem 1.25rem" }}>
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <Ornament variant="sprig" tone="terracotta" size={56} style={{ marginBottom: "0.6rem", opacity: 0.85 }} />
              <p className="eyebrow">Vos questions</p>
              <h2 className="display-lg" style={{ marginTop: "0.9rem", maxWidth: "14ch" }}>
                Tout ce que vous
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  vous demandez
                </span>
                .
              </h2>
              <p
                style={{
                  marginTop: "1.5rem",
                  color: "var(--ink-soft)",
                  lineHeight: 1.65,
                  maxWidth: "40ch",
                }}
              >
                Une question qui n&apos;est pas listée&nbsp;? Appelez-nous
                ou écrivez-nous, on prend le temps de répondre.
              </p>
            </div>
            <div className="md:col-span-8">
              <Faq items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ_ITEMS.map((it) => ({
                "@type": "Question",
                name: it.q,
                acceptedAnswer: { "@type": "Answer", text: it.a },
              })),
            }),
          }}
        />
      </section>

      {/* CTA */}
      <section style={{ background: "var(--terracotta-deep)", color: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "6rem 1.25rem", textAlign: "center" }}>
          <OrnamentRule variant="fleuron" tone="ochre-light" size={36} width={360} style={{ marginBottom: "2rem" }} />
          <h2
            className="display-xl accent"
            style={{
              color: "var(--ivory)",
              lineHeight: 1,
              fontWeight: 350,
            }}
          >
            Parlons-en.
          </h2>
          <p
            style={{
              marginTop: "1.25rem",
              maxWidth: "44ch",
              marginLeft: "auto",
              marginRight: "auto",
              color: "var(--linen-deep)",
              lineHeight: 1.7,
            }}
          >
            Chaque événement est unique. Racontez-nous le vôtre,
            et nous vous proposerons une visite et un devis adaptés.
          </p>
          <div className="flex flex-wrap gap-3 justify-center" style={{ marginTop: "2rem" }}>
            <Link
              href="/contact"
              className="btn"
              style={{ background: "var(--ivory)", color: "var(--terracotta-deep)", borderColor: "var(--ivory)" }}
            >
              Nous contacter
            </Link>
            <a
              href={`tel:${SITE.phones[0].replace(/\s/g, "")}`}
              className="btn"
              style={{ background: "transparent", color: "var(--ivory)", borderColor: "var(--ivory)" }}
            >
              {SITE.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
