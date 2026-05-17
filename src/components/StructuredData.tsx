import { SITE } from "@/lib/site";

export function StructuredData() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: SITE.address.city,
    postalCode: SITE.address.postalCode,
    addressRegion: SITE.address.region,
    addressCountry: "FR",
  };
  const geo = {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  };
  const sameAs = [
    SITE.social.facebookMain,
    SITE.social.facebookDomain,
    SITE.social.mariagesNet,
    SITE.social.abcsalles,
  ];
  const images = [
    `${SITE.url}/images/mariages/mdp-55.jpg`,
    `${SITE.url}/images/mariages/mdp-15.jpg`,
    `${SITE.url}/images/mariages/mdp-22.jpg`,
    `${SITE.url}/images/mariages/mdp-30.jpg`,
  ];
  const description =
    "Ancien corps de ferme restauré en plein cœur du Lautrécois, dans le Tarn — salle de réception jusqu'à 200 personnes, terrasse couverte, chapelle extérieure.";

  const graph = [
    {
      "@type": ["EventVenue", "LocalBusiness"],
      "@id": `${SITE.url}/#venue`,
      name: SITE.name,
      alternateName: SITE.shortName,
      description,
      address,
      geo,
      telephone: SITE.phones[0],
      email: SITE.email,
      url: SITE.url,
      image: images,
      logo: `${SITE.url}/logo/logo-dore.png`,
      maximumAttendeeCapacity: SITE.capacity,
      priceRange: "€€",
      areaServed: [
        { "@type": "City", name: "Albi" },
        { "@type": "City", name: "Castres" },
        { "@type": "City", name: "Toulouse" },
        { "@type": "AdministrativeArea", name: "Tarn" },
        { "@type": "AdministrativeArea", name: "Occitanie" },
      ],
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE.url}/#venue` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#org`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo/logo-dore.png`,
      sameAs,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phones[0],
        contactType: "reservations",
        areaServed: "FR",
        availableLanguage: ["French"],
      },
    },
  ];

  const schema = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
