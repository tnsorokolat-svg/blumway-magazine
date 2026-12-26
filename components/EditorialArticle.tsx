import Link from "next/link";
import type { Article, Locale } from "@/data/articles";

const home: Record<Locale, string> = { uk: "/", en: "/en", ru: "/ru" };
const labels = {
  uk: { back: "До журналу", read: "ЧИТАННЯ", by: "Автор", related: "ЩЕ В ЦЬОМУ НАПРЯМКУ", brand: "Незалежний міжнародний жіночий журнал" },
  en: { back: "Back to journal", read: "READING", by: "By", related: "EXPLORE THIS SECTION", brand: "An independent international women's magazine" },
  ru: { back: "В журнал", read: "ЧТЕНИЕ", by: "Автор", related: "ЕЩЁ В ЭТОМ РАЗДЕЛЕ", brand: "Независимый международный женский журнал" }
};

export default function EditorialArticle({ article, locale }: { article: Article; locale: Locale }) {
  const t = article.translations[locale];
  const date = new Intl.DateTimeFormat(locale === "uk" ? "uk-UA" : locale === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(article.date + "T12:00:00"));
  return <main className="bw-site bw-article-site">
    <div className="bw-topline"><span>{labels[locale].brand.toUpperCase()}</span><div className="bw-languages">{(["uk","en","ru"] as const).map(lang => <a key={lang} href={lang === "uk" ? "/articles/" + article.slug : "/" + lang + "/articles/" + article.slug} className={locale === lang ? "is-current" : ""}>{lang.toUpperCase()}</a>)}</div></div>
    <header className="bw-masthead"><Link className="bw-logo" href={home[locale]}>BLUMWAY</Link><span className="bw-tagline">THE ART OF BECOMING</span></header>
    <article className="bw-article">
      <Link className="bw-back" href={home[locale]}>← {labels[locale].back}</Link>
      <div className="bw-article-heading"><span className="bw-kicker">BLUMWAY / {t.sectionLabel}</span><h1>{t.title}</h1><p className="bw-article-dek">{t.dek}</p>
        <div className="bw-article-meta"><span>{labels[locale].by} · {article.author}</span><span>{date}</span><span>{article.readingTime} {labels[locale].read}</span></div>
      </div>
      <figure className="bw-article-hero"><img src={article.image} alt={t.title}/></figure>
      <div className="bw-article-body">{t.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <div className="bw-article-end"><span>BLUMWAY</span><p>THE ART OF BECOMING</p></div>
    </article>
    <footer className="bw-footer"><div className="bw-footer-top"><Link className="bw-footer-logo" href={home[locale]}>BLUMWAY</Link><p>{locale === "en" ? "Your path. Your voice. Your way." : locale === "ru" ? "Твой путь. Твой голос. По-своему." : "Твій шлях. Твій голос. По-своєму."}</p><span>{labels[locale].brand}</span></div><div className="bw-footer-bottom"><span>© {new Date().getFullYear()} BLUMWAY</span><span>THE ART OF BECOMING</span><div><Link href={home[locale]}>{labels[locale].back}</Link></div></div></footer>
  </main>;
}
