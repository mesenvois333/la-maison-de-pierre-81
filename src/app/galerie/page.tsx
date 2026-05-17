import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Ornament, OrnamentRule } from "@/components/Ornament";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Découvrez La Maison de Pierre en images : salle de réception, terrasse couverte, décorations de mariage, ambiances et détails — un cadre champêtre et authentique dans le Tarn.",
};

const PHOTOS = [
  { src: "/images/mariages/mdp-01.jpg", alt: "Bar en tonneaux de chêne devant un mur en pierre", span: "wide" as const },
  { src: "/images/mariages/mdp-05.jpg", alt: "Cérémonie en extérieur avec arche fleurie et vue sur la campagne", span: "tall" as const },
  { src: "/images/mariages/mdp-09.jpg", alt: "Table ronde dressée avec chemin de jute et fleurs sauvages", span: "square" as const },
  { src: "/images/mariages/mdp-15.jpg", alt: "Salle de réception aux murs en pierre et vitraux colorés", span: "wide" as const },
  { src: "/images/mariages/mdp-02.jpg", alt: "Espace lounge extérieur et plumes de pampa", span: "square" as const },
  { src: "/images/mariages/mdp-04.jpg", alt: "Bar à sirop sur tonneaux sous la terrasse couverte", span: "tall" as const },
  { src: "/images/mariages/mdp-10.jpg", alt: "Escalier en pierre et grille en fer forgé du jardin", span: "square" as const },
  { src: "/images/mariages/mdp-17.jpg", alt: "Vintage pickup devant la façade en pierre", span: "square" as const },
  { src: "/images/mariages/mdp-21.jpg", alt: "Arche hexagonale et fauteuils Emmanuelle en osier", span: "wide" as const },
  { src: "/images/mariages/mdp-22.jpg", alt: "Terrasse extérieure ouverte sur la campagne tarnaise", span: "tall" as const },
  { src: "/images/mariages/mdp-25.jpg", alt: "Grille en fer forgé, lilas et horizon vallonné", span: "square" as const },
  { src: "/images/mariages/mdp-27.jpg", alt: "Ambiance bohème, pampa et osier au coucher du soleil", span: "square" as const },
  { src: "/images/mariages/mdp-30.jpg", alt: "Cérémonie laïque dressée en plein air", span: "wide" as const },
  { src: "/images/mariages/mdp-34.jpg", alt: "Photobooth rustique avec bottes de foin et bannière Just Married", span: "square" as const },
  { src: "/images/mariages/mdp-41.jpg", alt: "Salon de jardin face à l'horizon de collines", span: "tall" as const },
  { src: "/images/mariages/mdp-44.jpg", alt: "Fauteuils paons fleuris pour la cérémonie", span: "square" as const },
  { src: "/images/mariages/mdp-45.jpg", alt: "Décor d'extérieur en herbe haute et bois clair", span: "square" as const },
  { src: "/images/mariages/mdp-47.jpg", alt: "Tables habillées prêtes à accueillir les convives", span: "wide" as const },
  { src: "/images/mariages/mdp-50.jpg", alt: "Réception en intérieur sous des voilages clairs", span: "square" as const },
  { src: "/images/mariages/mdp-52.jpg", alt: "Coin photo bohème avec fauteuils peint et pampa", span: "tall" as const },
  { src: "/images/mariages/mdp-55.jpg", alt: "Décoration de table romantique aux teintes naturelles", span: "square" as const },
  { src: "/images/mariages/mdp-06.jpg", alt: "Espace cocktail au coucher du soleil", span: "square" as const },
  { src: "/images/mariages/mdp-07.jpg", alt: "Composition florale champêtre sur une table dressée", span: "wide" as const },
  { src: "/images/mariages/mdp-08.jpg", alt: "Détail rustique en bois et lin", span: "square" as const },
  { src: "/images/mariages/mdp-11.jpg", alt: "Coin convivial sous la terrasse couverte", span: "tall" as const },
  { src: "/images/mariages/mdp-13.jpg", alt: "Espace de réception aux poutres apparentes", span: "square" as const },
  { src: "/images/mariages/mdp-14.jpg", alt: "Coin lounge et plumes de pampa", span: "square" as const },
  { src: "/images/mariages/mdp-16.jpg", alt: "Vue sur le jardin et son arche florale", span: "wide" as const },
  { src: "/images/mariages/mdp-18.jpg", alt: "Mise en place pour un dîner aux chandelles", span: "tall" as const },
  { src: "/images/mariages/mdp-20.jpg", alt: "Décor d'entrée avec lanternes et fleurs", span: "square" as const },
  { src: "/images/mariages/mdp-23.jpg", alt: "Espace photobooth bohème", span: "square" as const },
  { src: "/images/mariages/mdp-24.jpg", alt: "Vue d'ensemble du jardin paysager", span: "wide" as const },
  { src: "/images/mariages/mdp-26.jpg", alt: "Détails déco champêtre et fleurs sauvages", span: "square" as const },
  { src: "/images/mariages/mdp-28.jpg", alt: "Décor rustique sous la terrasse", span: "tall" as const },
  { src: "/images/mariages/mdp-31.jpg", alt: "Ambiance de soirée aux lumières chaudes", span: "square" as const },
  { src: "/images/mariages/mdp-33.jpg", alt: "Composition florale et bougies sur table", span: "square" as const },
  { src: "/images/mariages/mdp-35.jpg", alt: "Espace cérémonie en extérieur sur pelouse", span: "wide" as const },
  { src: "/images/mariages/mdp-36.jpg", alt: "Détail de mise en table en harmonie naturelle", span: "tall" as const },
  { src: "/images/mariages/mdp-38.jpg", alt: "Mobilier rustique sur la terrasse extérieure", span: "square" as const },
  { src: "/images/mariages/mdp-39.jpg", alt: "Bar champêtre et décor en bois", span: "square" as const },
  { src: "/images/mariages/mdp-40.jpg", alt: "Vue panoramique sur la campagne du Tarn", span: "wide" as const },
  { src: "/images/mariages/mdp-42.jpg", alt: "Coin cocktail décoré avec touches florales", span: "square" as const },
  { src: "/images/mariages/mdp-43.jpg", alt: "Détail décoration mariage rustique-chic", span: "tall" as const },
  { src: "/images/mariages/mdp-46.jpg", alt: "Mise en scène champêtre dans le jardin", span: "square" as const },
  { src: "/images/mariages/mdp-48.jpg", alt: "Ambiance lounge et lumière naturelle", span: "square" as const },
  { src: "/images/mariages/mdp-49.jpg", alt: "Détails table avec verrines et bougies", span: "wide" as const },
  { src: "/images/mariages/mdp-51.jpg", alt: "Espace réception sous voilages blancs", span: "tall" as const },
  { src: "/images/mariages/mdp-53.jpg", alt: "Décor de cérémonie aux teintes douces", span: "square" as const },
  { src: "/images/mariages/mdp-54.jpg", alt: "Coin détente extérieur en fin de journée", span: "square" as const },
  { src: "/images/mariages/mdp-57.jpg", alt: "Détail décoration de table en lin et fleurs", span: "wide" as const },
  { src: "/images/mariages/mdp-58.jpg", alt: "Vue sur la terrasse couverte au matin", span: "square" as const },
  { src: "/images/mariages/mdp-59.jpg", alt: "Ambiance de soirée chaleureuse", span: "tall" as const },
];

export default function GaleriePage() {
  return (
    <>
      <section className="bg-warm-wash">
        <div className="container-page" style={{ padding: "5rem 1.25rem 3rem" }}>
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <span className="tag">Galerie photos</span>
              <h1 className="display-xl" style={{ marginTop: "1.5rem", maxWidth: "16ch" }}>
                La maison
                <br />
                <span className="accent" style={{ color: "var(--terracotta-deep)" }}>
                  en images.
                </span>
              </h1>
              <Ornament variant="sprig" tone="terracotta" size={96} style={{ marginTop: "1.5rem", opacity: 0.85 }} />
            </div>
            <div className="md:col-span-5">
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.1rem, 1.5vw, 1.35rem)",
                  fontWeight: 350,
                  lineHeight: 1.55,
                  color: "var(--ink-soft)",
                  letterSpacing: "-0.012em",
                }}
              >
                Terrasse ombragée, salle de réception décorée,
                chapelle extérieure, buffets d&apos;entreprise, ambiances de soirée…
                Un aperçu de l&apos;atmosphère que vous trouverez sur place.
              </p>
              <p
                style={{
                  marginTop: "1.25rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.04em",
                  color: "var(--terracotta)",
                }}
              >
                Cliquez pour agrandir
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--ivory)" }}>
        <div className="container-page" style={{ padding: "1rem 1.25rem 4rem" }}>
          <GalleryGrid photos={PHOTOS} />
          <OrnamentRule
            variant="sprig"
            tone="terracotta"
            size={72}
            width={420}
            style={{ marginTop: "5rem" }}
          />
        </div>
      </section>
    </>
  );
}
