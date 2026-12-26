type Locale = "uk" | "en" | "ru";
const content = {
  uk: {
    nav:["Журнал","Люди","Свідомість і життя","Творчість","Місця","Випуски","Про нас"], issue:"Незалежний журнал · Культура · Люди · Внутрішній світ",
    title:"Мистецтво ставати собою", intro:"Простір для історій, думок і відкриттів, які допомагають побачити світ — і себе — трохи глибше.", explore:"Відкрити журнал",
    latest:"Редакційні напрямки", collection:"Чотири погляди на світ",
    directions:[["01","Свідомість і життя","Психологія, внутрішній світ, усвідомленість і щоденні відкриття."],["02","Люди","Особисті історії, розмови та досвід, що надихає."],["03","Творчий світ","Книги, література, мистецтво та ідеї, що формують культуру."],["04","Місця","Міста, подорожі, культури й простори з власним характером."]],
    note:"Ми віримо, що кожна історія — це спосіб наблизитися до себе, почути іншого й відчути ширший світ.", noteLabel:"Наша філософія", footer:"Незалежне міжнародне медіа"
  },
  en: {
    nav:["Journal","People","Mind & Life","Creative","Places","Editions","About"], issue:"Independent journal · Culture · People · Inner life",
    title:"The Art of Becoming", intro:"A space for stories, ideas and discoveries that help us see the world — and ourselves — a little more deeply.", explore:"Explore the journal",
    latest:"Editorial directions", collection:"Four ways of seeing the world",
    directions:[["01","Mind & Life","Psychology, inner life, mindfulness and everyday discoveries."],["02","People","Personal stories, conversations and experiences that inspire."],["03","Creative World","Books, literature, art and ideas that shape culture."],["04","Places","Cities, journeys, cultures and spaces with a character of their own."]],
    note:"We believe every story is a way to come closer to ourselves, hear one another and feel the wider world.", noteLabel:"Our philosophy", footer:"An independent international media"
  },
  ru: {
    nav:["Журнал","Люди","Сознание и жизнь","Творчество","Места","Выпуски","О нас"], issue:"Независимый журнал · Культура · Люди · Внутренний мир",
    title:"Искусство становиться собой", intro:"Пространство историй, мыслей и открытий, которые помогают увидеть мир — и себя — немного глубже.", explore:"Открыть журнал",
    latest:"Редакционные направления", collection:"Четыре взгляда на мир",
    directions:[["01","Сознание и жизнь","Психология, внутренний мир, осознанность и ежедневные открытия."],["02","Люди","Личные истории, беседы и опыт, который вдохновляет."],["03","Творческий мир","Книги, литература, искусство и идеи, формирующие культуру."],["04","Места","Города, путешествия, культуры и пространства со своим характером."]],
    note:"Мы верим, что каждая история — это способ стать ближе к себе, услышать другого и почувствовать большой мир.", noteLabel:"Наша философия", footer:"Независимое международное медиа"
  }
} as const;
const paths: Record<Locale,string> = {uk:"/",en:"/en",ru:"/ru"};
export default function EditorialHome({locale}:{locale:Locale}) {
  const t=content[locale];
  return <main className="site-shell">
    <div className="topline"><span>{t.issue}</span><div className="languages" aria-label="Choose language">
      {(["uk","en","ru"] as const).map(lang=><a key={lang} href={paths[lang]} className={locale===lang?"active":""} aria-current={locale===lang?"page":undefined}>{lang.toUpperCase()}</a>)}
    </div></div>
    <header className="masthead"><a className="wordmark" href={paths[locale]} aria-label="BLUMWAY home">BLUMWAY</a><div className="tagline">The Art of Becoming</div></header>
    <nav className="nav" aria-label="Main navigation">{t.nav.map((item,index)=><a key={item} href={index===0?"#journal":"#directions"}>{item}</a>)}</nav>
    <section className="hero" id="journal"><div className="hero-copy"><span className="eyebrow">BLUMWAY · {locale==="uk"?"ПЕРШИЙ ПОГЛЯД":locale==="ru"?"ПЕРВЫЙ ВЗГЛЯД":"A FIRST LOOK"}</span><h1>{t.title}</h1><p>{t.intro}</p><a className="text-link" href="#directions">{t.explore} <span aria-hidden="true">↗</span></a></div><div className="hero-art" role="img" aria-label="Abstract earthy-toned editorial artwork"/></section>
    <section className="section" id="directions"><div className="section-heading"><h2>{t.latest}</h2><span>{t.collection}</span></div><div className="directions">
      {t.directions.map(([number,title,description])=><article className="direction" key={number}><small>{number}</small><h3>{title}</h3><p>{description}</p></article>)}
    </div></section>
    <section className="manifesto"><small>{t.noteLabel}</small><p>{t.note}</p></section>
    <footer className="footer"><span>© {new Date().getFullYear()} BLUMWAY</span><span>{t.footer}</span><span>THE ART OF BECOMING</span></footer>
  </main>;
}
