export const SITE_CONFIG = {
  name: "Church Street Solicitors",
  legalName: "Church Street Solicitors Ltd",
  url: "https://www.churchstreetsolicitors.com",
  locale: "en_GB",
  language: "en-GB",
  themeColor: "#0B1120",
  defaultImage: "/plates/lead.jpg",
  defaultImageAlt:
    "Church Street Solicitors — Stratford, East London legal practice",
  logo: "/images/logo.png",
  telephone: "+442082210233",
  displayPhone: "020 8221 0233",
  email: "admin@churchstreetsolicitors.com",
  complaintsEmail: "o.omoniruvbe@churchstreetsolicitors.com",
  foundingDate: "2015",
  sraNumber: "623965",
  address: {
    streetAddress: "12 Church Street",
    addressLocality: "Stratford",
    addressRegion: "London",
    postalCode: "E15 3HX",
    addressCountry: "GB",
  },
  geo: {
    latitude: 51.535865,
    longitude: 0.008003,
  },
  areaServed: [
    "Stratford",
    "Newham",
    "East London",
    "London",
    "United Kingdom",
  ],
  openingHours: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:30",
    },
  ],
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildCanonicalUrl(pathname: string, site?: URL): string {
  const base = site ? site.toString().replace(/\/$/, "") : SITE_CONFIG.url;
  const cleanPath =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+|\/+$/g, "")}`;
  return `${base}${cleanPath}`;
}

export function buildOrganizationSchema(siteUrl = SITE_CONFIG.url) {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    "@id": `${siteUrl}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: siteUrl,
    logo: `${siteUrl}${SITE_CONFIG.logo}`,
    image: `${siteUrl}${SITE_CONFIG.defaultImage}`,
    telephone: SITE_CONFIG.telephone,
    email: SITE_CONFIG.email,
    foundingDate: SITE_CONFIG.foundingDate,
    priceRange: "££",
    address: {
      "@type": "PostalAddress",
      ...SITE_CONFIG.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: SITE_CONFIG.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    openingHoursSpecification: SITE_CONFIG.openingHours,
    knowsAbout: [
      "UK Immigration Law",
      "Family Law",
      "Criminal Defence",
      "Housing Law",
      "Employment Law",
      "Civil Litigation",
    ],
    sameAs: ["https://www.sra.org.uk"],
  };
}

export function buildWebSiteSchema(siteUrl = SITE_CONFIG.url) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: SITE_CONFIG.name,
    inLanguage: SITE_CONFIG.language,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  siteUrl = SITE_CONFIG.url
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path, new URL(siteUrl)),
    })),
  };
}
