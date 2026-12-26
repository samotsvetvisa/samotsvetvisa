import Link from "next/link";
import { ConsultationLink } from "./ConsultationLink";
import { GlobalTalentCheck } from "./GlobalTalentCheck";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { reasonCounts, reasonLabels, REFUSALS, REFUSALS_ON_MANDATORY, REFUSALS_WITH_CRITERIA, type ReasonId } from "../content/global-talent-check";
import { SITE_URL, withTrailingSlash } from "../site";

type Locale = "ru" | "en";

const copy = {
  ru: {
    home: "Главная",
    eyebrow: "Великобритания · Global Talent",
    title: "Проверьте документы на Global Talent до подачи",
    intro: "Десять вопросов, минуты три. Они взяты из настоящих отказов: 51 заявитель рассказал о своем на открытом форуме. В конце увидите одно место, с которого стоит начать. Ответы остаются в Вашем браузере, почту не спрашиваем.",
    badge: "Digital technology, эксперты Tech Nation",
    dataEyebrow: "Откуда вопросы",
    dataTitle: "Из-за чего отказали 51 раз",
    dataIntro: `В ${REFUSALS_WITH_CRITERIA} делах известно, что стало с обязательным критерием, признанием в отрасли. В ${REFUSALS_ON_MANDATORY} из них он не прошел.`,
    caption: "Сколько отказов из 51 называют эту причину",
    note: "Отзывы экспертов заявители выложили или пересказали сами, с января 2025 по декабрь 2026 года. Причины разложил Claude, помощник на основе ИИ, в два прохода. В одном деле их бывает до семи, имен здесь нет. Tech Nation свою статистику причин не публикует, а на форум пишут далеко не все, поэтому доли примерные.",
    links: [["/global-talent-criteria", "Карта критериев и состав документов"], ["/audit", "Как мы проверяем документы"]],
    sourcesEyebrow: "Первоисточники",
    sourceTitle: "Где читать требования",
    sourceNote: "Решение принимают Tech Nation и Home Office. Перед подачей сверьте действующие страницы.",
    ctaEyebrow: "Ваш случай",
    ctaTitle: "Нашли слабое место?",
    ctaBody: "Расскажите о нем в заявке. Созвон до 20 минут, бесплатно, документы заранее готовить не нужно.",
    cta: "Бесплатная консультация",
  },
  en: {
    home: "Home",
    eyebrow: "United Kingdom · Global Talent",
    title: "Check your Global Talent documents before you file",
    intro: "Ten questions, about three minutes. They come from 51 refusals that applicants described on an open forum. At the end you see one place to start. Your answers stay in your browser and we do not ask for an email.",
    badge: "Digital technology, Tech Nation assessors",
    dataEyebrow: "Where the questions come from",
    dataTitle: "Why 51 applications were refused",
    dataIntro: `In ${REFUSALS_WITH_CRITERIA} cases we know what happened to the mandatory criterion, recognition in the sector. In ${REFUSALS_ON_MANDATORY} of them it failed.`,
    caption: "Refusals out of 51 that name this reason",
    note: "Applicants posted or summarised this assessor feedback themselves between January 2025 and December 2026. Claude, an AI assistant, sorted the reasons in two passes. One case can have up to seven, and no names appear here. Tech Nation does not publish its reasons and far from everyone writes on the forum, so the shares are approximate.",
    links: [["/global-talent-criteria", "Criteria map and document list"], ["/audit", "How we check documents"]],
    sourcesEyebrow: "Primary sources",
    sourceTitle: "Where to read the requirements",
    sourceNote: "Tech Nation and the Home Office make the decision. Check the current pages before you file.",
    ctaEyebrow: "Your case",
    ctaTitle: "Found the weak point?",
    ctaBody: "Tell us about it in the form. The call takes up to 20 minutes, it is free, and you do not need to prepare documents.",
    cta: "Free consultation",
  },
} as const;

const sources = [
  ["GOV.UK: eligibility", "https://www.gov.uk/global-talent-digital-technology/eligibility"],
  ["GOV.UK: endorsement documents", "https://www.gov.uk/global-talent-digital-technology/documents-you-need-to-apply-endorsement"],
  ["UK Tech Nation Visa Alumni Forum", "https://discourse.tnvisaforum.org/"],
] as const;

export function GlobalTalentCheckPage({ locale = "ru" }: { locale?: Locale }) {
  const text = copy[locale];
  const base = locale === "en" ? "/en" : "";
  const url = `${SITE_URL}${base}/global-talent-check/`;
  const reasons = Object.entries(reasonCounts) as [ReasonId, number][];
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: text.home, item: `${SITE_URL}${base || "/"}` }, { "@type": "ListItem", position: 2, name: text.title, item: url }] };
  const application = { "@context": "https://schema.org", "@type": "WebApplication", name: text.title, description: text.intro, url, applicationCategory: "BusinessApplication", operatingSystem: "Web", isAccessibleForFree: true, inLanguage: locale, publisher: { "@id": `${SITE_URL}/#organisation` } };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application) }} />
    <SiteHeader locale={locale} />
    <main>
      <section className="inner-hero section-shell criteria-hero dnv-hero"><div><p className="eyebrow">{text.eyebrow}</p><h1>{text.title}</h1></div><div><p>{text.intro}</p><strong className="criteria-reviewed">{text.badge}</strong></div></section>
      <section className="section-shell dnv-calc-section"><GlobalTalentCheck locale={locale} /></section>
      <section className="section-shell criteria-section gt-reasons">
        <div className="section-heading"><div><p className="eyebrow">{text.dataEyebrow}</p><h2>{text.dataTitle}</h2></div><p>{text.dataIntro}</p></div>
        <table><caption>{text.caption}</caption><tbody>{reasons.map(([id, count]) => <tr key={id}><th scope="row">{reasonLabels[locale][id]}</th><td><span aria-hidden="true" style={{ width: `${(count / REFUSALS) * 100}%` }} /><b>{count}</b></td></tr>)}</tbody></table>
        <p className="gt-reasons-note">{text.note}</p>
        <p className="dnv-links">{text.links.map(([href, label]) => <Link className="text-link" key={href} href={withTrailingSlash(`${base}${href}`)}>{label} <span aria-hidden="true">↗</span></Link>)}</p>
      </section>
      <section className="section-shell sources-block criteria-sources"><div><p className="eyebrow">{text.sourcesEyebrow}</p><h2>{text.sourceTitle}</h2><p>{text.sourceNote}</p></div><div>{sources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <span>↗</span></a>)}</div></section>
      <section className="section-shell closing-cta"><div><p className="eyebrow eyebrow-light">{text.ctaEyebrow}</p><h2>{text.ctaTitle}</h2></div><div><p>{text.ctaBody}</p><ConsultationLink className="button button-gold" locale={locale} country="uk" program="global-talent" location="check_final">{text.cta}</ConsultationLink></div></section>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
