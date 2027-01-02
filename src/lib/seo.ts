// Search and share metadata for every public page: titles, descriptions, canonical links and structured data.
import shareImage from "@/assets/share-image.jpg.asset.json";
import { adultPlans, childrenPlans, contact, teacher, type Plan } from "./content";
import { adultas, paquetesNinos } from "./content-es";

// The public site address. Canonical links, og:url and structured data always use it, never the request host.
export const SITE_URL = "https://plum-lavender-language-school.lovable.app";
export const SITE_NAME = "US English Teachers";
export const SHARE_IMAGE_URL = `${SITE_URL}${shareImage.url}`;

export type SeoLang = "en" | "es";
type JsonLd = Record<string, unknown>;

export const siteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

const ORG_ID = `${SITE_URL}/#organization`;

// Only facts the site itself states: name, contact details, hours, languages taught, where it is registered.
export const organizationLd: JsonLd = {
  "@type": "EducationalOrganization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: siteUrl("/"),
  image: SHARE_IMAGE_URL,
  description: "Online language school registered in Omaha, Nebraska. Private 1-on-1 online English classes for children and adults, plus French lessons, taught on Zoom.",
  telephone: "+1-402-885-4880",
  email: contact.email,
  address: { "@type": "PostalAddress", addressLocality: "Omaha", addressRegion: "NE", addressCountry: "US" },
  areaServed: "Worldwide",
  knowsLanguage: ["en", "fr"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "21:00",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+1-402-885-4880",
    email: contact.email,
    availableLanguage: ["English", "Spanish"],
  },
};

export const websiteLd: JsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: siteUrl("/"),
  inLanguage: ["en", "es"],
  publisher: { "@id": ORG_ID },
};

export const teacherLd: JsonLd = {
  "@type": "Person",
  "@id": `${SITE_URL}/#teacher-jacquelyn`,
  name: teacher.name,
  jobTitle: "English teacher",
  description: teacher.paragraphs.join(" "),
  worksFor: { "@id": ORG_ID },
};

function offers(plans: Plan[], url: string) {
  return plans.map((p) => ({
    "@type": "Offer",
    name: `${p.tier} — ${p.detail}`,
    price: p.price.replace(/[^0-9.]/g, ""),
    priceCurrency: "USD",
    url,
  }));
}

function serviceLd(opts: { path: string; name: string; description: string; audience: string; lang: SeoLang; teaches: string[]; plans: Plan[]; enrollmentPlan?: "regular-english" }): JsonLd {
  return {
    "@type": "Service",
    "@id": `${siteUrl(opts.path)}#classes`,
    name: opts.name,
    description: opts.description,
    serviceType: "Private online language classes",
    url: siteUrl(opts.path),
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
    availableChannel: { "@type": "ServiceChannel", name: "Zoom", availableLanguage: opts.teaches },
    audience: { "@type": "Audience", audienceType: opts.audience },
    offers: offers(opts.plans, opts.enrollmentPlan
      ? `${siteUrl(opts.lang === "es" ? "/es/inscribirse" : "/enroll")}?plan=${opts.enrollmentPlan}`
      : opts.lang === "es" ? siteUrl(opts.path) : siteUrl("/enroll")),
  };
}

export const childrenServiceLd = serviceLd({
  path: "/children",
  name: "Private online language classes for children",
  description: "Private 1-on-1 online English classes for children and teens ages 5–18, customized to each child.",
  audience: "Children and teens ages 5–18",
  lang: "en",
  teaches: ["English"],
  plans: childrenPlans,
  enrollmentPlan: "regular-english",
});

export const adultsServiceLd = serviceLd({
  path: "/adults",
  name: "Private online English classes for adults",
  description: "Private 1-on-1 online English classes for adults and business professionals from around the world, including a Business English package.",
  audience: "Adults and business professionals",
  lang: "en",
  teaches: ["English"],
  plans: adultPlans,
});

export const homeBusinessServiceLd = serviceLd({
  path: "/",
  name: "Private online Business English classes",
  description: "Private 1-on-1 online Business English for working adults and professionals, personalized to each student's English goals. Diamond package: five 55-minute classes for $315 USD.",
  audience: "Working adults and business professionals",
  lang: "en",
  teaches: ["English"],
  plans: adultPlans.filter((plan) => plan.tier === "Diamond Package for Business English"),
});

export const ninosServiceLd = serviceLd({
  path: "/es",
  name: "Clases privadas de inglés en línea para niños y adolescentes",
  description: "Clases privadas 1 a 1 de inglés en línea para niños y adolescentes de 5 a 18 años con profesores de EE. UU.",
  audience: "Niños y adolescentes de 5 a 18 años",
  lang: "es",
  teaches: ["English"],
  plans: paquetesNinos,
  enrollmentPlan: "regular-english",
});

export const adultasServiceLd = serviceLd({
  path: "/es/adultas",
  name: "Clases privadas de inglés en línea para mujeres adultas",
  description: "Clases privadas 1 a 1 de inglés en línea para mujeres adultas de todo el mundo, con un paquete para profesionales de negocios.",
  audience: "Mujeres adultas",
  lang: "es",
  teaches: ["English"],
  plans: adultas.paquetes,
});

type HeadInput = {
  path: string;
  title: string;
  description: string;
  lang?: SeoLang;
  /** The matching page in the other language, when one exists. */
  alternate?: string;
  type?: "website" | "article";
  /** Extra structured data for this page; the school itself is always included. */
  jsonLd?: JsonLd[];
  extraMeta?: Record<string, string>[];
};

export function pageHead({ path, title, description, lang = "en", alternate, type = "website", jsonLd = [], extraMeta = [] }: HeadInput) {
  const url = siteUrl(path);
  const en = lang === "en" ? path : alternate;
  const es = lang === "es" ? path : alternate;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: lang === "es" ? "es_US" : "en_US" },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      ...extraMeta,
    ],
    links: [
      { rel: "canonical", href: url },
      ...(alternate && en && es
        ? [
            { rel: "alternate", hrefLang: "en", href: siteUrl(en) },
            { rel: "alternate", hrefLang: "es", href: siteUrl(es) },
            { rel: "alternate", hrefLang: "x-default", href: siteUrl(en) },
          ]
        : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            organizationLd,
            websiteLd,
            { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: lang, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": ORG_ID } },
            ...jsonLd,
          ],
        }),
      },
    ],
  };
}

const hours = contact.hours[0]?.time ?? "";

// Titles stay under about 60 characters and descriptions under about 155.
export const pageSeo = {
  businessEnglish: { path: "/business-english", alternate: "/es/ingles-de-negocios", title: "Online Business English Classes | US English Teachers", description: "Private 1-on-1 online Business English for working adults and professionals. Personalized workplace English lessons with secure Stripe enrollment." },
  inglesNegocios: { path: "/es/ingles-de-negocios", alternate: "/business-english", lang: "es", title: "Inglés de negocios en línea | US English Teachers", description: "Clases privadas 1 a 1 de inglés de negocios en línea para adultos y profesionales. Inglés para el trabajo e inscripción segura con Stripe." },
  home: { path: "/", title: "Online Business English Classes | US English Teachers", description: "Private 1-on-1 online Business English for working adults and professionals. Personalized English lessons on Zoom, plus classes for children." },
  children: { path: "/children", alternate: "/es", title: "Online English Classes for Kids | US English Teachers", description: "Private 1-on-1 online English classes for kids and teens ages 5–18 with native-speaking teachers. Free 10-minute trial class." },
  french: { path: "/french", alternate: "/es/frances", title: "Private Online French Classes | US English Teachers", description: "Learn French online in private 1-on-1 lessons with experienced, native-speaking teachers. Personalized classes with secure Stripe enrollment." },
  frances: { path: "/es/frances", alternate: "/french", lang: "es", title: "Clases de francés en línea | US English Teachers", description: "Aprenda francés en clases privadas 1 a 1 en línea con profesores experimentados y hablantes nativos. Inscripción segura con Stripe." },
  adults: { path: "/adults", alternate: "/es/adultas", title: "Online English Classes for Adults | US English Teachers", description: "Learn English online with a private 1-on-1 English tutor. ESL and Business English classes for adults from around the world. Packages from $75." },
  testimonials: { path: "/testimonials", title: "Online English Class Reviews | US English Teachers", description: "Read what parents and adult students say about their private online English lessons with US English Teachers, and watch parent video reviews." },
  inscribirse: { path: "/es/inscribirse", alternate: "/enroll", lang: "es", title: "Inscripción a clases de inglés online | US English Teachers", description: "Elija sus clases privadas 1 a 1 de inglés, inglés de negocios o francés en línea. Precios en USD y pago seguro con Stripe." },
  enroll: { path: "/enroll", alternate: "/es/inscribirse", title: "Enroll in Online English Classes | US English Teachers", description: "Choose a package of private 1-on-1 online English, Business English or French classes. All prices in USD, with secure Stripe checkout." },
  freeTrial: { path: "/free-trial", title: "Free Trial Online English Class | US English Teachers", description: "New students get 1 free 10-minute trial class: a private online English lesson for kids ages 5–18 where we also check your child's English level." },
  contact: { path: "/contact", title: "Contact US English Teachers | Online English Tutor", description: `Ask about private online English lessons for kids and adults. Call 402-885-4880 or email us, Monday to Friday, ${hours}.` },
  review: { path: "/review", title: "Leave a Review | US English Teachers", description: "Share your experience of private online English classes with US English Teachers on Trustpilot, or send us your review." },
  ninos: { path: "/es", alternate: "/children", lang: "es", title: "Clases de inglés en línea para niños | US English Teachers", description: "Clases de inglés en línea, privadas 1 a 1, para niños y adolescentes de 5 a 18 años con profesores de EE. UU. Paquetes desde $65 USD." },
  blog: { path: "/blog", title: "Language Learning Blog | US English Teachers", description: "Answers to common questions about learning English and French online: finding a tutor, private vs group classes, kids' lessons and more." },
  adultas: { path: "/es/adultas", alternate: "/adults", lang: "es", title: "Clases de inglés online para adultas | US English Teachers", description: "Aprenda inglés online en clases privadas 1 a 1 para mujeres adultas de todo el mundo, con profesores de inglés titulados. Paquetes desde $75 USD." },
} satisfies Record<string, Omit<HeadInput, "jsonLd">>;

// Head tags and Article structured data for one blog article.
export function articleHead(post: { slug: string; lang: string; title: string; meta_title: string; description: string; category: string; published_at: string; updated_at: string }) {
  const path = `/blog/${post.slug}`;
  const lang: SeoLang = post.lang === "es" ? "es" : "en";
  const withName = `${post.meta_title} | ${SITE_NAME}`;
  return pageHead({
    path,
    lang,
    type: "article",
    title: withName.length <= 60 ? withName : post.meta_title,
    description: post.description,
    extraMeta: [
      { property: "article:published_time", content: post.published_at },
      { property: "article:modified_time", content: post.updated_at },
    ],
    jsonLd: [
      {
        "@type": "Article",
        "@id": `${siteUrl(path)}#article`,
        headline: post.title,
        description: post.description,
        articleSection: post.category,
        inLanguage: lang,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        image: SHARE_IMAGE_URL,
        mainEntityOfPage: { "@id": `${siteUrl(path)}#webpage` },
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
    ],
  });
}
