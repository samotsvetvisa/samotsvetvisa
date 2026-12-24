/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultationLink } from "../../components/ConsultationLink";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { formatArticleDate } from "../../content/article-date";
import { articles } from "../../content/articles";
import { articlesEn } from "../../content/articles-en";
import { OG_IMAGE, pageMetadata, SITE_URL } from "../../site";

export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? pageMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
    hasAlternate: articlesEn.some((item) => item.slug === article.slug),
  }) : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const isEditorial = article.author === "Редакция Samotsvet";
  const consultationCountry = ({ uk: "uk", usa: "usa", spain: "spain", france: "france" } as const)[article.relatedCountry];
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.prepared ?? article.published,
    dateModified: article.update?.date ?? article.prepared ?? article.published,
    author: isEditorial
      ? { "@type": "Organization", name: "Samotsvet", url: SITE_URL }
      : { "@type": "Person", name: article.author, url: `${SITE_URL}/about#nikita` },
    publisher: { "@id": `${SITE_URL}/#organisation` },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    image: `${SITE_URL}${OG_IMAGE}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <SiteHeader />
      <main>
        <article className="article-page section-shell">
          <header>
            <p className="eyebrow">{article.tag}</p>
            <h1>{article.title}</h1>
            <div className="article-byline">{isEditorial ? <span>{article.author}</span> : <Link href="/about/#nikita">{article.author}</Link>}<span aria-hidden="true">{" · "}</span><span>{article.reading}</span><span aria-hidden="true">{" · "}</span>{article.prepared ? <><time dateTime={article.published}>Событие {formatArticleDate(article.published)}</time><span aria-hidden="true">{" · "}</span><time dateTime={article.prepared}>Опубликовано {formatArticleDate(article.prepared)}</time></> : <time dateTime={article.published}>Опубликовано {formatArticleDate(article.published)}</time>}</div>
            <p className="article-lead">{article.lead}</p>
            {article.update && <p className="article-update"><strong>Обновление от {formatArticleDate(article.update.date)}</strong> {article.update.text} <Link href={article.update.href}>{article.update.label} <span aria-hidden="true">→</span></Link></p>}
          </header>
          <div className="article-body">
            {article.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                {section.pairs && <dl className="article-pairs">{section.pairs.map((pair) => <div key={pair.title}><dt>{pair.title}</dt><dd>{pair.text}</dd></div>)}</dl>}
              </section>
            ))}
            {article.sources && article.sources.length > 0 && (
              <section className="article-sources" aria-labelledby="article-sources-title">
                <p className="eyebrow">Первоисточники</p>
                <h2 id="article-sources-title">{article.title}: официальные документы</h2>
                <p>Сверяйте дату публикации, статус документа и редакцию, действующую на дату конкретной подачи.</p>
                <div>
                  {article.sources.map((source) => <a href={source.href} key={source.href} target="_blank" rel="noreferrer">{source.label}<span aria-hidden="true">↗</span></a>)}
                </div>
              </section>
            )}
            <aside>
              <p>Обсудим, как это относится к Вашей ситуации</p>
              <Link href={`/countries/${article.relatedCountry}/`}>Посмотреть маршрут</Link>
              <ConsultationLink country={consultationCountry} program={article.slug} location="article_end">Бесплатная консультация</ConsultationLink>
            </aside>
            {isEditorial ? (
              <section className="article-author article-author-editorial" id="article-author" aria-label="О редакции">
                <div><p className="article-author-label">Редакция</p><h2>Samotsvet</h2><p>Материал подготовлен редакцией Samotsvet по официальным источникам. Мы отделяем действующие правила от предложений и объясняем, как изменения влияют на маршрут и сроки.</p></div>
              </section>
            ) : (
              <section className="article-author" id="article-author" aria-label="Об авторе">
                <div className="article-author-photo"><img src="/nikita-founder-white-v3.webp" alt="Никита Самоцветов" width="180" height="220" /></div>
                <div>
                  <p className="article-author-label">Автор</p>
                  <h2><Link href="/about/#nikita">Никита Самоцветов</Link></h2>
                  <p>Никита Самоцветов - фаундер Samotsvet. Отвечает за стратегию и контроль качества подготовки кейсов.</p>
                </div>
              </section>
            )}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
