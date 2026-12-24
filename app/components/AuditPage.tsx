import Link from "next/link";
import { ConsultationLink } from "./ConsultationLink";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { documentQuestions } from "../content/document-questions";
import { SITE_URL, withTrailingSlash } from "../site";

type Locale = "ru" | "en";

const copy = {
  ru: {
    eyebrow: "Аудит кейса",
    title: "Проверим кейс UK Global Talent до подачи",
    intro: "Смотрим готовый или почти готовый комплект для digital technology. Через пять рабочих дней Вы получаете письменный вывод: подавать, усилить или отложить подачу.",
    badge: "€290 · 5 рабочих дней",
    statsTitle: "Пересмотр редко спасает слабый комплект",
    stats: [
      ["91%", "решенных заявок Tech Nation отклонила в 2026 году, данные до конца июля"],
      ["82%", "решенных заявок получили отказ в 2025 году"],
      ["4%", "пересмотров закончились успехом, всего решено около 1 900"],
    ],
    statsNote: "Доли округлены. Это данные Home Office по запросу FOI2026/10735 в публикации Edgewater Legal. Они предварительные: часть решений 2026 года еще не учтена.",
    resultTitle: "Что Вы получаете",
    results: [
      ["Записка на 2–3 страницы", "Таблица по критериям: какой документ что подтверждает и чего не хватает."],
      ["Три главные причины возможного отказа", "Для каждой указан документ или пробел, на котором держится вывод."],
      ["План на две недели и на три месяца", "Что исправить сразу и где нужны новые профессиональные действия."],
      ["Список лишнего", "Материалы, которые ослабляют комплект и которые лучше убрать."],
      ["Созвон на 45 минут", "Никита Самоцветов разбирает вывод и отвечает на вопросы."],
      ["Зачет стоимости", "Сумма аудита засчитывается в полное сопровождение."],
    ],
    sampleEyebrow: "Пример записки",
    sampleTitle: "Так выглядит вывод",
    sampleIntro: "Возьмите эту таблицу и заполните ее по своим документам. Пустые клетки покажут, что доделать до подачи.",
    sampleTag: "Пример условный",
    sampleCase: "Тимлид продуктовой компании, маршрут Exceptional Talent",
    sampleVerdict: "Усилить. Подавать через три месяца",
    sampleRiskLabel: "Главный риск: ",
    sampleRisk: "работу кандидата высоко оценил работодатель, признания от отрасли в документах почти нет.",
    sampleHeaders: ["Документ", "Что подтверждает", "Чего не хватает", "Что сделать"],
    sampleRows: [
      ["Схема платежного контура и график простоев", "Личный вклад в продукт", "Дата решения и автор схемы", "Дополнить: самый сильный документ в комплекте"],
      ["Доклад, 450 человек в зале", "Признание в отрасли", "Как отбирали доклады и почему позвали именно его", "Запросить письмо организатора"],
      ["Письмо директора", "Должность и задачи", "Примеры личных решений и результат", "Попросить автора описать два эпизода своими словами"],
      ["Премия компании", "Оценку внутри компании", "Внешнее жюри и личный отбор", "Убрать из комплекта"],
    ],
    samplePlans: [
      ["За две недели", "Письмо организатора, дата и авторство схемы, CV без расхождений с письмами."],
      ["За три месяца", "Выступление или открытый инструмент вне компании и отклик тех, кто им пользуется."],
    ],
    questionsEyebrow: "Метод проверки",
    questionsTitle: "Семь вопросов к каждому документу",
    questionsIntro: "По этим вопросам видно, что документ доказывает о самом заявителе. Проверьте по ним свой комплект до обращения.",
    questionsHeaders: ["Вопрос", "Где обычно слабое место"],
    fitTitle: "Кому подходит",
    fit: [
      ["Собираете кейс сами", "Нужен внешний взгляд до отправки документов в Tech Nation."],
      ["Уже получили отказ", "Разбираем решение и показываем варианты: пересмотр, новая подача или другой маршрут."],
      ["Работаете с консультантом", "Нужно второе мнение по готовому комплекту."],
    ],
    stepsEyebrow: "Порядок работы",
    stepsTitle: "Четыре шага от заявки до вывода",
    steps: [
      ["01", "Заявка", "Заполните пять коротких полей. В заявке с этой страницы мы видим, что нужен аудит."],
      ["02", "Документы", "После ответа пришлите комплект. Паспортные данные и коммерческую тайну закройте."],
      ["03", "Проверка", "Пять рабочих дней с момента, когда получены документы и оплата."],
      ["04", "Вывод", "Присылаем записку и план, затем созваниваемся."],
    ],
    priceEyebrow: "Стоимость",
    priceTitle: "€290 для первых десяти клиентов",
    priceBody: "Далее €490. Сумма засчитывается в полное сопровождение.",
    boundaryLabel: "Граница: ",
    boundary: "В аудит входит проверка и план. Новые документы, письма и подача относятся к полному сопровождению. Одобрение не гарантируем: решение принимают Tech Nation и Home Office.",
    servicesLink: "Все услуги",
    sourceTitle: "Официальные требования и данные",
    sourceNote: "Перед подачей сверяйте действующую редакцию на GOV.UK.",
    ctaEyebrow: "Ваш кейс",
    ctaTitle: "Найдем слабые места до подачи",
    ctaBody: "Оставьте заявку. Ответим в течение рабочего дня и скажем, какие документы прислать.",
    cta: "Оставить заявку на аудит",
    home: "Главная",
    primarySources: "Первоисточники",
  },
  en: {
    eyebrow: "Case audit",
    title: "We test your UK Global Talent case before you file",
    intro: "We review a complete or nearly complete digital technology bundle. Within five working days you receive a written conclusion: file, strengthen or postpone.",
    badge: "€290 · 5 working days",
    statsTitle: "A review rarely rescues a weak bundle",
    stats: [
      ["91%", "of decided applications were refused by Tech Nation in 2026, data to the end of July"],
      ["82%", "of decided applications were refused in 2025"],
      ["4%", "of endorsement reviews succeeded, about 1,900 decided in total"],
    ],
    statsNote: "Figures are rounded. They are Home Office data under FOI2026/10735, as published by Edgewater Legal, and provisional: some 2026 decisions are not yet included.",
    resultTitle: "What you receive",
    results: [
      ["A two to three-page note", "A table by criterion: what each document supports and what is missing."],
      ["Three main grounds for a possible refusal", "Each one points to the document or gap behind the conclusion."],
      ["A two-week and a three-month plan", "What to correct now and where new professional activity is needed."],
      ["A removal list", "Material that weakens the bundle and is better left out."],
      ["A 45-minute call", "Nikita Samotsvetov explains the conclusion and answers questions."],
      ["Credit towards full support", "The audit fee is deducted from the full-support fee."],
    ],
    sampleEyebrow: "Sample note",
    sampleTitle: "What the conclusion looks like",
    sampleIntro: "Copy this table and fill it in for your own documents. The empty cells show what to finish before filing.",
    sampleTag: "Illustrative example",
    sampleCase: "Team lead at a product-led company, Exceptional Talent route",
    sampleVerdict: "Strengthen. File in three months",
    sampleRiskLabel: "Main risk: ",
    sampleRisk: "the employer rates the work highly, while the bundle shows almost no recognition from the wider sector.",
    sampleHeaders: ["Document", "What it supports", "What is missing", "What to do"],
    sampleRows: [
      ["Payment architecture diagram and downtime chart", "Personal contribution to the product", "Date of the decision and author of the diagram", "Complete it: the strongest document in the bundle"],
      ["Talk with 450 people in the room", "Recognition in the sector", "How talks were selected and why this speaker was invited", "Request a letter from the organiser"],
      ["Letter from the director", "Job title and duties", "Examples of personal decisions and their results", "Ask the author to describe two episodes in their own words"],
      ["Company award", "Recognition inside the company", "An external jury and individual selection", "Remove from the bundle"],
    ],
    samplePlans: [
      ["Within two weeks", "Organiser letter, date and authorship of the diagram, a CV that matches the letters."],
      ["Within three months", "A talk or an open tool outside the company, with a response from the people who use it."],
    ],
    questionsEyebrow: "Review method",
    questionsTitle: "Seven questions for every document",
    questionsIntro: "The answers show what a document proves about the applicant. Use them to check your own bundle before contacting us.",
    questionsHeaders: ["Question", "Where the weakness usually lies"],
    fitTitle: "Who it is for",
    fit: [
      ["You are preparing the case yourself", "You want an outside view before the documents go to Tech Nation."],
      ["You have been refused", "We read the decision and set out the options: a review, a new application or another route."],
      ["You already have a consultant", "You want a second opinion on a finished bundle."],
    ],
    stepsEyebrow: "Working order",
    stepsTitle: "Four steps from enquiry to conclusion",
    steps: [
      ["01", "Enquiry", "Complete five short fields. Enquiries from this page reach us marked as a case audit."],
      ["02", "Documents", "After our reply, send the bundle. Redact passport details and trade secrets."],
      ["03", "Review", "Five working days from receipt of the documents and payment."],
      ["04", "Conclusion", "We send the note and the plan, then discuss them on a call."],
    ],
    priceEyebrow: "Fee",
    priceTitle: "€290 for the first ten clients",
    priceBody: "€490 thereafter. The fee is credited towards full support.",
    boundaryLabel: "Boundary: ",
    boundary: "The audit covers the review and the plan. New documents, letters and filing belong to full support. Approval is not guaranteed: Tech Nation and the Home Office make the decision.",
    servicesLink: "All services",
    sourceTitle: "Official requirements and data",
    sourceNote: "Check the version in force on GOV.UK before filing.",
    ctaEyebrow: "Your case",
    ctaTitle: "Find the weak points before you file",
    ctaBody: "Send a short enquiry. We reply within one working day and tell you which documents to send.",
    cta: "Enquire about an audit",
    home: "Home",
    primarySources: "Primary sources",
  },
} as const;

const sources = [
  ["GOV.UK: eligibility", "https://www.gov.uk/global-talent-digital-technology/eligibility"],
  ["GOV.UK: endorsement documents", "https://www.gov.uk/global-talent-digital-technology/documents-you-need-to-apply-endorsement"],
  ["Edgewater Legal: Tech Nation refusal data, FOI2026/10735", "https://www.edgewaterlegal.com/insight/tech-nation-refusing-almost-90-of-global-talent-endorsement-applications/"],
] as const;

export function AuditPage({ locale = "ru" }: { locale?: Locale }) {
  const text = copy[locale];
  const base = locale === "en" ? "/en" : "";
  const url = `${SITE_URL}${base}/audit/`;
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: text.home, item: `${SITE_URL}${base || "/"}` }, { "@type": "ListItem", position: 2, name: text.title, item: url }] };
  const service = { "@context": "https://schema.org", "@type": "Service", name: text.title, description: text.intro, url, provider: { "@type": "ProfessionalService", name: "Samotsvet", url: SITE_URL }, offers: { "@type": "Offer", price: "290", priceCurrency: "EUR", url } };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
    <SiteHeader locale={locale} />
    <main>
      <section className="inner-hero section-shell criteria-hero"><div><p className="eyebrow">{text.eyebrow}</p><h1>{text.title}</h1></div><div><p>{text.intro}</p><strong className="criteria-reviewed">{text.badge}</strong></div></section>
      <section className="section-shell criteria-section"><h2>{text.resultTitle}</h2><div className="criteria-docs">{text.results.map(([title, body], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
      <section className="section-shell criteria-section audit-sample"><div className="section-heading"><div><p className="eyebrow">{text.sampleEyebrow}</p><h2>{text.sampleTitle}</h2></div><p>{text.sampleIntro}</p></div>
        <article className="audit-sheet">
          <div className="audit-sheet-head"><div><p>{text.sampleCase}</p><h3>{text.sampleVerdict}</h3></div><span>{text.sampleTag}</span></div>
          <p className="audit-sheet-risk"><strong>{text.sampleRiskLabel}</strong>{text.sampleRisk}</p>
          <table className="audit-sheet-table"><thead><tr>{text.sampleHeaders.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{text.sampleRows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={cell} data-label={text.sampleHeaders[index]}>{cell}</td>)}</tr>)}</tbody></table>
          <div className="audit-sheet-plans">{text.samplePlans.map(([title, body]) => <div key={title}><h4>{title}</h4><p>{body}</p></div>)}</div>
        </article>
      </section>
      <section className="criteria-band"><div className="section-shell criteria-section"><div className="section-heading"><div><p className="eyebrow eyebrow-light">{text.questionsEyebrow}</p><h2>{text.questionsTitle}</h2></div><p>{text.questionsIntro}</p></div><div className="legal-table-wrap"><table className="legal-table criteria-table audit-table"><thead><tr>{text.questionsHeaders.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{documentQuestions[locale].map(([question, weakness]) => <tr key={question}><td>{question}</td><td>{weakness}</td></tr>)}</tbody></table></div></div></section>
      <section className="section-shell criteria-section"><h2>{text.statsTitle}</h2><div className="criteria-start-grid audit-stats">{text.stats.map(([value, body]) => <article key={value}><strong>{value}</strong><p>{body}</p></article>)}</div><p className="audit-note">{text.statsNote}</p></section>
      <section className="section-shell criteria-section audit-fit"><h2>{text.fitTitle}</h2><div className="criteria-start-grid">{text.fit.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section className="section-shell section-block compact-process criteria-process"><p className="eyebrow">{text.stepsEyebrow}</p><h2>{text.stepsTitle}</h2><ol>{text.steps.map(([number, title, body]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></section>
      <section className="section-shell audit-price"><div><p className="eyebrow">{text.priceEyebrow}</p><h2>{text.priceTitle}</h2><p>{text.priceBody}</p></div><div><p className="service-boundary"><strong>{text.boundaryLabel}</strong>{text.boundary}</p><Link className="text-link" href={withTrailingSlash(`${base}/services`)}>{text.servicesLink} <span aria-hidden="true">↗</span></Link></div></section>
      <section className="section-shell sources-block criteria-sources"><div><p className="eyebrow">{text.primarySources}</p><h2>{text.sourceTitle}</h2><p>{text.sourceNote}</p></div><div>{sources.map(([label, href]) => <a href={href} target="_blank" rel="noreferrer" key={href}>{label} <span>↗</span></a>)}</div></section>
      <section className="section-shell closing-cta"><div><p className="eyebrow eyebrow-light">{text.ctaEyebrow}</p><h2>{text.ctaTitle}</h2></div><div><p>{text.ctaBody}</p><ConsultationLink className="button button-gold" locale={locale} country="uk" program="global-talent-audit" location="audit_final">{text.cta}</ConsultationLink></div></section>
    </main>
    <SiteFooter locale={locale} />
  </>;
}
