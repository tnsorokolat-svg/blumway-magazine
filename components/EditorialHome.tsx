type Locale = "uk" | "en" | "ru";
const copy = {
  uk: {
    nav:["Журнал","Свідомість і життя","Люди","Творчий світ","Місця","Випуски","Про нас"],
    slugs:["#journal","/inside","/people","/creative-world","/places","#editions","#manifesto"],
    issue:"НЕЗАЛЕЖНЕ МІЖНАРОДНЕ МЕДІА · КУЛЬТУРА · ЛЮДИ · ВНУТРІШНІЙ СВІТ",
    eyebrow:"ЖУРНАЛ ПРО ЛЮДИНУ ТА СВІТ НАВКОЛО",
    title:"Мистецтво ставати собою",
    intro:"Історії, думки й відкриття, що допомагають побачити світ — і себе — трохи глибше.",
    cta:"Дослідити журнал", directions:"Редакційні напрямки", directionsSub:"Чотири погляди на світ",
    cards:[
      ["01","Свідомість і життя","Психологія, внутрішній світ, усвідомленість і щоденні відкриття.","/inside"],
      ["02","Люди","Особисті історії, інтерв’ю та досвід, що надихає.","/people"],
      ["03","Творчий світ","Книги, література, мистецтво та ідеї, що формують культуру.","/creative-world"],
      ["04","Місця","Міста, подорожі, культури й простори з власним характером.","/places"]
    ],
    featured:"ПРО BLUMWAY", manifesto:"Ми створюємо простір для змістовних історій — про внутрішній світ людини, її творчість, вибір і місце у великому світі.",
    editions:"ВИПУСКИ ЖУРНАЛУ", editionsTitle:"Історії, до яких хочеться повертатися", editionsText:"Готуємо сезонні цифрові випуски BLUMWAY у форматі PDF. Перший випуск — у підготовці.", editionsCta:"Незабаром",
    footer:"Незалежне міжнародне медіа"
  },
  en: {
    nav:["Journal","Mind & Life","People","Creative World","Places","Editions","About"],
    slugs:["#journal","/en/inside","/en/people","/en/creative-world","/en/places","#editions","#manifesto"],
    issue:"INDEPENDENT INTERNATIONAL MEDIA · CULTURE · PEOPLE · INNER LIFE",
    eyebrow:"A JOURNAL ABOUT PEOPLE AND THE WORLD AROUND US",
    title:"The Art of Becoming",
    intro:"Stories, ideas and discoveries that help us see the world — and ourselves — a little more deeply.",
    cta:"Explore the journal", directions:"Editorial directions", directionsSub:"Four ways of seeing the world",
    cards:[
      ["01","Mind & Life","Psychology, inner life, mindfulness and everyday discoveries.","/en/inside"],
      ["02","People","Personal stories, interviews and experiences that inspire.","/en/people"],
      ["03","Creative World","Books, literature, art and ideas that shape culture.","/en/creative-world"],
      ["04","Places","Cities, journeys, cultures and spaces with a character of their own.","/en/places"]
    ],
    featured:"ABOUT BLUMWAY", manifesto:"We create a space for meaningful stories — about inner life, creativity, personal choices and our place in the wider world.",
    editions:"JOURNAL EDITIONS", editionsTitle:"Stories to return to", editionsText:"We are preparing seasonal digital BLUMWAY editions in PDF format. The first issue is in preparation.", editionsCta:"Coming soon",
    footer:"An independent international media"
  },
  ru: {
    nav:["Журнал","Сознание и жизнь","Люди","Творческий мир","Места","Выпуски","О нас"],
    slugs:["#journal","/ru/inside","/ru/people","/ru/creative-world","/ru/places","#editions","#manifesto"],
    issue:"НЕЗАВИСИМОЕ МЕЖДУНАРОДНОЕ МЕДИА · КУЛЬТУРА · ЛЮДИ · ВНУТРЕННИЙ МИР",
    eyebrow:"ЖУРНАЛ О ЧЕЛОВЕКЕ И МИРЕ ВОКРУГ",
    title:"Искусство становиться собой",
    intro:"Истории, мысли и открытия, которые помогают увидеть мир — и себя — немного глубже.",
    cta:"Исследовать журнал", directions:"Редакционные направления", directionsSub:"Четыре взгляда на мир",
    cards:[
      ["01","Сознание и жизнь","Психология, внутренний мир, осознанность и ежедневные открытия.","/ru/inside"],
      ["02","Люди","Личные истории, интервью и опыт, который вдохновляет.","/ru/people"],
      ["03","Творческий мир","Книги, литература, искусство и идеи, формирующие культуру.","/ru/creative-world"],
      ["04","Места","Города, путешествия, культуры и пространства со своим характером.","/ru/places"]
    ],
    featured:"О BLUMWAY", manifesto:"Мы создаём пространство для содержательных историй — о внутреннем мире человека, его творчестве, выборе и месте в большом мире.",
    editions:"ВЫПУСКИ ЖУРНАЛА", editionsTitle:"Истории, к которым хочется возвращаться", editionsText:"Готовим сезонные цифровые выпуски BLUMWAY в формате PDF. Первый выпуск — в подготовке.", editionsCta:"Скоро",
    footer:"Независимое международное медиа"
  }
} as const;
const home = {uk:"/",en:"/en",ru:"/ru"};
export default function EditorialHome({locale}:{locale:Locale}) {
  const t=copy[locale];
  return <main className="site-shell">
    <div className="topline"><span>{t.issue}</span><div className="languages" aria-label="Choose language">
      {(["uk","en","ru"] as const).map(lang=><a key={lang} href={home[lang]} className={locale===lang?"active":""} aria-current={locale===lang?"page":undefined}>{lang.toUpperCase()}</a>)}
    </div></div>
    <header className="masthead"><a className="wordmark" href={home[locale]} aria-label="BLUMWAY home">BLUMWAY</a><div className="tagline">The Art of Becoming</div></header>
    <nav className="nav" aria-label="Main navigation">{t.nav.map((item,index)=><a key={item} href={t.slugs[index]}>{item}</a>)}</nav>
    <section className="hero" id="journal"><div className="hero-copy"><span className="eyebrow">{t.eyebrow}</span><h1>{t.title}</h1><p>{t.intro}</p><a className="text-link" href="#directions">{t.cta} <span aria-hidden="true">↗</span></a></div><div className="hero-art" role="img" aria-label="Abstract earthy-toned editorial artwork"><span className="art-caption">A JOURNAL OF CULTURE & INNER LIFE</span></div></section>
    <section className="section" id="directions"><div className="section-heading"><div><span className="eyebrow">EXPLORE BLUMWAY</span><h2>{t.directions}</h2></div><span>{t.directionsSub}</span></div><div className="directions">
      {t.cards.map(([number,title,description,href])=><a className="direction" href={href} key={number}><small>{number}</small><h3>{title}</h3><p>{description}</p><span className="card-arrow" aria-hidden="true">↗</span></a>)}
    </div></section>
    <section className="manifesto" id="manifesto"><small>{t.featured}</small><p>{t.manifesto}</p></section>
    <section className="editions" id="editions"><div><small>{t.editions}</small><h2>{t.editionsTitle}</h2><p>{t.editionsText}</p></div><span className="edition-status">{t.editionsCta}</span></section>
    <footer className="footer"><span>© {new Date().getFullYear()} BLUMWAY</span><span>{t.footer}</span><span>THE ART OF BECOMING</span></footer>
  </main>;
}
