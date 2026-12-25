import Link from "next/link";
import { ConsultationLink } from "./ConsultationLink";
import { DnvCalculator } from "./DnvCalculator";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { dnvThreshold, SMI_MONTH, SMI_PAYMENT } from "../content/dnv-income";
import { SITE_URL, withTrailingSlash } from "../site";

type Locale = "ru" | "en";

const copy = {
  ru: {
    home: "Главная",
    eyebrow: "Испания · Digital Nomad Visa",
    title: "Хватит ли дохода на визу кочевника в Испанию",
    intro: "Введите доход в своей валюте и состав семьи. Калькулятор покажет порог 2027 года, разницу и то, что будет при скачке курса. Данные остаются в Вашем браузере.",
    badge: "Порог с 1 января 2027 года",
    tableTitle: "Порог для семьи в 2027 году",
    tableIntro: "Основной счет делит годовую минимальную зарплату €18 004 на двенадцать месяцев. Встречается и счет от одной выплаты €1 286, он ниже.",
    headers: ["Кто едет", "Счет от 12 месяцев", "Счет от одной выплаты"],
    people: ["Один человек", "Двое", "Трое", "Четверо", "Пятеро"],
    howTitle: "Что проверить, когда цифра сошлась",
    how: [
      ["Одна сумма в трех документах", "Договор, счета и банковская выписка должны показывать одно и то же. Комиссию и курс объясните одной строкой."],
      ["Три месяца с этой компанией", "Доход засчитывают по работе, которая длится не меньше трех месяцев до подачи."],
      ["Въезд", "В декабре 2026 года UGE отказала заявителю, который приехал по визе другой страны Шенгена. Проверьте свой маршрут до подачи."],
    ],
    entryLink: "Отказы из-за шенгена другой страны",
    incomeLink: "Как считают порог 2027 года",
    sourcesEyebrow: "Первоисточники",
    sourceTitle: "Откуда цифры",
    sourceNote: "Проверено 25 декабря 2026 года. Перед подачей сверьте требования на сайте консульства.",
    ctaEyebrow: "Ваш случай",
    ctaTitle: "Доход сошелся, а документы?",
    ctaBody: "Расскажите, где работаете и кто едет с Вами. Ответим в течение рабочего дня и скажем, чего не хватает.",
    cta: "Бесплатная консультация",
  },
  en: {
    home: "Home",
    eyebrow: "Spain · Digital Nomad Visa",
    title: "Is your income enough for Spain’s digital nomad visa?",
    intro: "Enter your income in your own currency and choose your family size. The calculator shows the 2027 threshold, the difference and the effect of a swing in the exchange rate. Your figures stay in your browser.",
    badge: "Threshold from 1 January 2027",
    tableTitle: "Family thresholds in 2027",
    tableIntro: "The main method divides the annual minimum wage of €18,004 by twelve months. Some offices work from a single payment of €1,286, which gives a lower figure.",
    headers: ["Who is moving", "Based on 12 months", "Based on one payment"],
    people: ["One person", "Two people", "Three people", "Four people", "Five people"],
    howTitle: "What to check once the figure works",
    how: [
      ["One amount in three documents", "The contract, invoices and bank statement should show the same sum. Explain fees and exchange differences in one line."],
      ["Three months with the same company", "Income counts when the working relationship has lasted at least three months before you file."],
      ["How you entered", "In December 2026 UGE refused an applicant who had arrived on another Schengen country’s visa. Check your own route before you file."],
    ],
    entryLink: "Refusals over another country’s Schengen visa",
    incomeLink: "How the 2027 threshold is calculated",
    sourcesEyebrow: "Primary sources",
    sourceTitle: "Where the figures come from",
    sourceNote: "Checked on 25 December 2026. Confirm the requirements with your consulate before filing.",
    ctaEyebrow: "Your case",
    ctaTitle: "The income works. Do the documents?",
    ctaBody: "Tell us where you work and who is moving with you. We reply within one working day and say what is missing.",
    cta: "Free consultation",
  },
} as const;

const sources = [
  ["BOE: Real Decreto 1013/2026", "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24189"],
  ["BOE: Ley 14/2013, art. 74 quinquies", "https://www.boe.es/buscar/act.php?id=BOE-A-2013-10074"],
  ["Exteriores: teletrabajo, medios económicos", "https://www.exteriores.gob.es/Consulados/bogota/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Colombia&scd=31&scs=Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29"],
] as const;

export function DnvCalculatorPage({ locale = "ru" }: { locale?: Locale }) {
  const text = copy[locale];
  const base = locale === "en" ? "/en" : "";
  const url = `${SITE_URL}${base}/spain-dnv-calculator/`;
  const euro = (value: number) => `€${value.toLocaleString(locale === "ru" ? "ru-RU" : "en-GB")}`;
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: text.home, item: `${SITE_URL}${base || "/"}` }, { "@type": "ListItem", position: 2, name: text.title, item: url }] };
  const application = { "@context": "https://schema.org", "@type": "WebApplication", name: text.title, description: text.intro, url, applicationCategory: "FinanceApplication", operatingSystem: "Web", isAccessibleForFree: true, inLanguage: locale, publisher: { "@id": `${SITE_URL}/#organisation` } };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application) }} />
    <SiteHeader locale={locale} />
    <main>
      <section className="inner-hero section-shell criteria-hero dnv-hero"><div><p className="eyebrow">{text.eyebrow}</p><h1>{text.title}</h1></div><div><p>{text.intro}</p><strong className="criteria-reviewed">{text.badge}</strong></div></section>
      <section className="section-shell dnv-calc-section"><DnvCalculator locale={locale} /></section>
      <section className="section-shell criteria-section dnv-table"><div className="section-heading"><h2>{text.tableTitle}</h2><p>{text.tableIntro}</p></div>
        <table className="audit-sheet-table"><thead><tr>{text.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{text.people.map((label, index) => <tr key={label}><td data-label={text.headers[0]}>{label}</td><td data-label={text.headers[1]}>{euro(dnvThreshold(SMI_MONTH, index))}</td><td data-label={text.headers[2]}>{euro(dnvThreshold(SMI_PAYMENT, index))}</td></tr>)}</tbody></table>
      </section>
      <section className="section-shell criteria-section dnv-checks"><h2>{text.howTitle}</h2><div className="criteria-start-grid">{text.how.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><p className="dnv-links"><Link className="text-link" href={withTrailingSlash(`${base}/blog/spain-dnv-schengen-other-country`)}>{text.entryLink} <span aria-hidden="true">↗</span></Link><Link className="text-link" href={withTrailingSlash(`${base}/blog/spain-dnv-income-2027`)}>{text.incomeLink} <span aria-hidden="true">↗</span></Link></p></section>
      <section className="section-shell sources-block criteria-sources"><div><p className="eyebrow">{text.sourcesEyebrow}</p><h2>{text.sourceTitle}</h2><p>{text.sourceNote}</p></div><div>{sources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <span>↗</span></a>)}</div></section>
      <section className="section-shell closing-cta"><div><p className="eyebrow eyebrow-light">{text.ctaEyebrow}</p><h2>{text.ctaTitle}</h2></div><div><p>{text.ctaBody}</p><ConsultationLink className="button button-gold" locale={locale} country="spain" program="dnv-calculator" location="dnv_calculator">{text.cta}</ConsultationLink></div></section>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
