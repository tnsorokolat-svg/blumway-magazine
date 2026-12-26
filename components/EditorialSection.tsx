import Link from "next/link";
import EditorialArticle from "@/components/EditorialArticle";
import { getArticlesBySection } from "@/data/articles";
type Locale = "uk" | "en" | "ru";
const home = {uk:"/",en:"/en",ru:"/ru"};
const content = {
 uk:{back:"Повернутися до журналу",note:"Перші авторські матеріали BLUMWAY готуються до публікації.",footer:"Незалежний жіночий журнал",latest:"МАТЕРІАЛИ РУБРИКИ",read:"ЧИТАТИ МАТЕРІАЛ",empty:"Нові матеріали з’являться тут найближчим часом."},
 en:{back:"Back to the journal",note:"The first original BLUMWAY features are being prepared for publication.",footer:"An independent women's magazine",latest:"LATEST STORIES",read:"READ THE STORY",empty:"New stories will appear here soon."},
 ru:{back:"Вернуться к журналу",note:"Первые авторские материалы BLUMWAY готовятся к публикации.",footer:"Независимый женский журнал",latest:"МАТЕРИАЛЫ РУБРИКИ",read:"ЧИТАТЬ МАТЕРИАЛ",empty:"Новые материалы скоро появятся здесь."}
} as const;
const items = {
 uk:{
 inside:["Внутрішній світ","01","Психологія, самоусвідомлення, стосунки із собою та мистецтво змінюватися.","Тут ми говоримо про внутрішню свободу, складні почуття та право обирати власний шлях."],
 women:["Жінки","02","Особисті історії, портрети, інтерв’ю та досвід, який надихає.","Голоси жінок, їхні рішення, відкриття та історії життя без готових сценаріїв."],
 culture:["Культура","03","Книги, мистецтво, кіно, дизайн та ідеї сучасного світу.","Досліджуємо культуру як простір натхнення, діалогу та нових поглядів."],
 living:["Життя","04","Подорожі, міста, простір, стиль і краса повсякденності.","Про місця, звички та маленькі радощі, з яких складається наше життя."],
 "work-money":["Справа і гроші","05","Кар’єра, власна справа, фінансова незалежність і нові можливості.","Чесні розмови про роботу, гроші, амбіції та свободу створювати власні правила."],
 "between-the-lines":["Між рядками","06","Есеї, авторські колонки, листи та тексти, що залишаються з нами.","Тексти з особистим голосом — про досвід, пам’ять, вибір і те, що важко назвати."]
 },
 en:{
 inside:["Inner Life","01","Psychology, self-discovery, our relationship with ourselves and the art of change.","A space for inner freedom, complex feelings and the right to choose your own path."],
 women:["Women","02","Personal stories, portraits, interviews and experiences that inspire.","Women's voices, choices, discoveries and lives beyond ready-made scripts."],
 culture:["Culture","03","Books, art, cinema, design and ideas shaping the contemporary world.","Culture as a space for inspiration, dialogue and new perspectives."],
 living:["Living","04","Travel, cities, spaces, style and the beauty of everyday life.","The places, rituals and small pleasures that make a life."],
 "work-money":["Work & Money","05","Careers, entrepreneurship, financial independence and new possibilities.","Honest conversations about work, money, ambition and making your own rules."],
 "between-the-lines":["Between the Lines","06","Essays, columns, letters and words that stay with us.","Personal writing about experience, memory, choice and the things that are hard to name."]
 },
 ru:{
 inside:["Внутренний мир","01","Психология, самопознание, отношения с собой и искусство меняться.","Здесь мы говорим о внутренней свободе, сложных чувствах и праве выбирать свой путь."],
 women:["Женщины","02","Личные истории, портреты, интервью и опыт, который вдохновляет.","Голоса женщин, их решения, открытия и истории жизни без готовых сценариев."],
 culture:["Культура","03","Книги, искусство, кино, дизайн и идеи современного мира.","Исследуем культуру как пространство вдохновения, диалога и новых взглядов."],
 living:["Жизнь","04","Путешествия, города, пространство, стиль и красота повседневности.","О местах, привычках и маленьких радостях, из которых складывается наша жизнь."],
 "work-money":["Дело и деньги","05","Карьера, своё дело, финансовая независимость и новые возможности.","Честные разговоры о работе, деньгах, амбициях и свободе создавать собственные правила."],
 "between-the-lines":["Между строк","06","Эссе, авторские колонки, письма и тексты, которые остаются с нами.","Тексты с личным голосом — об опыте, памяти, выборе и том, что трудно назвать."]
 }
} as const;
export default function EditorialSection({locale,slug}:{locale:Locale;slug:string}) {
 const t=content[locale]; const item=items[locale][slug as keyof typeof items.uk]; const articles=getArticlesBySection(slug);
 return <main className="bw-site"><div className="bw-topline"><span>BLUMWAY · THE ART OF BECOMING</span><div className="bw-languages">{(["uk","en","ru"] as const).map(lang=><a key={lang} href={home[lang]} className={locale===lang?"is-current":""}>{lang.toUpperCase()}</a>)}</div></div><header className="bw-masthead"><Link className="bw-logo" href={home[locale]}>BLUMWAY</Link><span className="bw-tagline">THE ART OF BECOMING</span></header><section className="bw-section-page"><Link className="bw-back" href={home[locale]}>← {t.back}</Link><span className="bw-kicker">BLUMWAY / {item?.[1] ?? "—"}</span><h1>{item?.[0] ?? "BLUMWAY"}</h1><p className="bw-section-lead">{item?.[2] ?? t.note}</p><div className="bw-section-note"><p>{item?.[3] ?? t.note}</p></div></section>
 <section className="bw-section-stories"><div className="bw-kicker">{t.latest}</div>{articles.length ? <div className="bw-story-grid">{articles.map(article=>{const copy=article.translations[locale];return <Link className="bw-story-card" key={article.slug} href={locale==="uk"?"/articles/"+article.slug:"/"+locale+"/articles/"+article.slug}><div className="bw-story-image"><img src={article.image} alt={copy.title}/></div><span className="bw-story-meta">{article.date} · {article.readingTime} {locale==="en"?"MIN READ":locale==="ru"?"МИН ЧТЕНИЯ":"ХВ ЧИТАННЯ"}</span><h2>{copy.title}</h2><p>{copy.excerpt}</p><span className="bw-story-link">{t.read} →</span></Link>})}</div> : <p className="bw-section-empty">{t.empty}</p>}</section>
 <footer className="bw-footer"><div className="bw-footer-top"><Link className="bw-footer-logo" href={home[locale]}>BLUMWAY</Link><p>THE ART OF BECOMING</p><span>{t.footer}</span></div><div className="bw-footer-bottom"><span>© {new Date().getFullYear()} BLUMWAY</span><span>THE ART OF BECOMING</span><div><Link href={home[locale]}>{t.back}</Link></div></div></footer></main>;
}
