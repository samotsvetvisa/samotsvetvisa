import type { Metadata } from "next";

export const SITE_URL = "https://samotsvetvisa.com";
export const SITE_NAME = "Samotsvet";
export const LEGAL_NAME = "Индивидуальный предприниматель Самоцветов Никита Андреевич";
export const FOUNDER_NAME = "Никита Самоцветов";
export const OG_IMAGE = "/og-samotsvet-2.png";
export const CONTACT_EMAIL = "karfagen38@gmail.com";
export const TELEGRAM_HANDLE = "@samotsvetvisa";
export const TELEGRAM_URL = "https://t.me/samotsvetvisa";
export const TELEGRAM_DIRECT_URL = "https://t.me/samotsvetvisa?direct";

export const CONSULTATION_COUNTRY_CODES = {
  uk: "uk",
  usa: "us",
  us: "us",
  spain: "es",
  es: "es",
  france: "fr",
  fr: "fr",
  compare: "compare",
} as const;

export type ConsultationCountry = keyof typeof CONSULTATION_COUNTRY_CODES;

export function consultationHref({
  locale = "ru",
  country,
  program,
}: {
  locale?: "ru" | "en";
  country?: ConsultationCountry | "";
  program?: string;
} = {}) {
  const pathname = withTrailingSlash(`${locale === "en" ? "/en" : ""}/assessment`);
  const params = new URLSearchParams();
  if (country) params.set("country", CONSULTATION_COUNTRY_CODES[country]);
  if (program) params.set("program", program);
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export const SERVICE_MODEL_RU = "Работа начинается с бесплатной первичной консультации. Для платного проекта Samotsvet письменно фиксирует маршрут, задачи, сроки и роли участников. Затем команда собирает материалы, сверяет факты между документами, координирует профильных партнеров и сопровождает подачу в согласованном объеме.";
export const SERVICE_MODEL_EN = "Work begins with a free initial consultation. For a paid project, Samotsvet records the route, tasks, timetable and responsibilities in writing. The team then assembles the material, reconciles facts across documents, co-ordinates specialist partners and manages the agreed filing scope.";

export const SERVICE_PRICES = [
  { code: "UK", countryRu: "Великобритания", countryEn: "United Kingdom", price: "от €5 000", priceEn: "from €5,000", timelineRu: "от 2 месяцев", timelineEn: "from 2 months", noteRu: "В стоимость работы входит проектирование стратегии, карта критериев, подготовка доказательств и рекомендаций и координация подачи. Государственные сборы и внешние специалисты рассчитываются отдельно.", noteEn: "Our fee covers strategy, the criteria map, evidence and reference preparation, and filing co-ordination. Government fees and external professionals are quoted separately." },
  { code: "US", countryRu: "США", countryEn: "United States", price: "от €8 000", priceEn: "from €8,000", timelineRu: "от 1 месяца", timelineEn: "from 1 month", noteRu: "Рассмотрение ведомством зависит от маршрута. Подробные сроки указаны на странице США.", noteEn: "Government processing depends on the route. The US page sets out route-specific timing." },
  { code: "ES", countryRu: "Испания", countryEn: "Spain", price: "от €1 600", priceEn: "from €1,600", timelineRu: "от 1 месяца", timelineEn: "from 1 month", noteRu: "Стоимость ниже, чем по другим направлениям: маршрут короче и не требует доказательств профессионального признания. Результат: вид на жительство для удаленной работы.", noteEn: "The fee is lower because the route is shorter and does not require evidence of professional recognition. The outcome is residence for international remote work." },
  { code: "FR", countryRu: "Франция", countryEn: "France", price: "от €6 000", priceEn: "from €6,000", timelineRu: "от 2 месяцев", timelineEn: "from 2 months", noteRu: "Объем зависит от основания, стадии проекта и необходимости подтверждать инновационность, финансирование и роль основателя. Внешние заключения и государственные сборы рассчитываются отдельно.", noteEn: "Scope depends on the route, project stage and the evidence needed for innovation, funding and the founder's role. External opinions and government fees are quoted separately." },
] as const;

export function withTrailingSlash(path: string) {
  if (!path.startsWith("/") || path === "/") return path;
  const match = path.match(/^([^?#]*)(.*)$/);
  if (!match) return path;
  const [, pathname, suffix] = match;
  return `${pathname.endsWith("/") ? pathname : `${pathname}/`}${suffix}`;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  locale?: "ru" | "en";
  hasAlternate?: boolean;
  image?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  locale = "ru",
  hasAlternate = true,
  image = OG_IMAGE,
}: PageMetadataOptions): Metadata {
  const socialTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const isEnglish = locale === "en";
  const canonicalPath = withTrailingSlash(path);
  const ruPath = withTrailingSlash(isEnglish ? path.replace(/^\/en/, "") || "/" : path);
  const enPath = withTrailingSlash(isEnglish ? path : path === "/" ? "/en" : `/en${path}`);
  const openGraph = type === "article"
    ? {
        title: socialTitle,
        description,
        url: canonicalPath,
        type: "article" as const,
        locale: isEnglish ? "en_GB" : "ru_RU",
        siteName: SITE_NAME,
        images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
      }
    : {
        title: socialTitle,
        description,
        url: canonicalPath,
        type: "website" as const,
        locale: isEnglish ? "en_GB" : "ru_RU",
        siteName: SITE_NAME,
        images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
      };

  return {
    title,
    description,
    alternates: hasAlternate
      ? { canonical: canonicalPath, languages: { ru: ruPath, en: enPath, "x-default": ruPath } }
      : { canonical: canonicalPath, languages: { [locale]: canonicalPath, "x-default": canonicalPath } },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
