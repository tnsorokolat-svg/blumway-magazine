type Locale = "uk" | "en" | "ru";
const copy = {
  uk: {
    top:"НЕЗАЛЕЖНИЙ ЖІНОЧИЙ ЖУРНАЛ · КУЛЬТУРА · ІСТОРІЇ · ІДЕЇ",
    nav:["Журнал","Внутрішній світ","Жінки","Культура","Життя","Випуск № 01","Маніфест"],
    links:["#home","/inside","/women","/culture","/living","#issue","#manifesto"],
    kicker:"НЕЗАЛЕЖНИЙ МІЖНАРОДНИЙ ЖІНОЧИЙ ЖУРНАЛ",
    headline:"Можна\nпо-своєму.",
    intro:"Про жінок, які обирають власний шлях. Про внутрішню свободу, культуру, сміливість змінюватися і красу бути собою.",
    explore:"УВІЙТИ ДО СВІТУ BLUMWAY",
    cover:"ІСТОРІЇ ЖІНОК · ІДЕЇ · КУЛЬТУРА",
    note:"THE ART OF BECOMING",
    pillarsLabel:"СВІТ BLUMWAY",
    pillarsTitle:"Життя не має єдиного сценарію.",
    pillarsIntro:"Шість напрямків, одна спільна ідея: можна бути собою — і створювати власну історію.",
    pillars:[
      ["01","INSIDE","Внутрішній світ","Психологія, самоусвідомлення, стосунки із собою та мистецтво змінюватися.","/inside"],
      ["02","WOMEN","Жінки","Особисті історії, портрети, інтерв’ю та досвід, який надихає.","/women"],
      ["03","CULTURE","Культура","Книги, мистецтво, кіно, дизайн та ідеї сучасного світу.","/culture"],
      ["04","LIVING","Життя","Подорожі, міста, простір, стиль і краса повсякденності.","/living"],
      ["05","WORK & MONEY","Справа і гроші","Кар’єра, власна справа, фінансова незалежність і нові можливості.","/work-money"],
      ["06","BETWEEN THE LINES","Між рядками","Есеї, авторські колонки, листи та тексти, що залишаються з нами.","/between-the-lines"]
    ],
    manifestoLabel:"НАША ФІЛОСОФІЯ",
    manifesto:"Не існує єдиного правильного способу бути жінкою. Є твій досвід, твій голос, твої рішення і твій шлях. Тут можна бути в процесі. Тут можна по-своєму.",
    manifestoSign:"BLUMWAY — THE ART OF BECOMING",
    issueLabel:"ПЕРШИЙ ЦИФРОВИЙ ВИПУСК · № 01",
    issueTitle:"Можна по-своєму",
    issueText:"Перший випуск BLUMWAY — про право обирати себе. Історії, розмови й тексти про зміни, близькість, роботу, тіло та власний голос.",
    issueButton:"ПЕРШИЙ ВИПУСК ГОТУЄТЬСЯ",
    issueMeta:"СЕЗОННИЙ PDF · УКРАЇНСЬКА / ENGLISH / РУССКИЙ",
    footerLine:"Незалежний журнал для жінок",
    footerQuote:"Твій шлях. Твій голос. По-своєму.",
    footerNav:["Instagram","Редакція","Повернутися нагору"],
    footerLinks:["https://www.instagram.com/","#manifesto","#home"]
  },
  en: {
    top:"INDEPENDENT WOMEN'S MAGAZINE · CULTURE · STORIES · IDEAS",
    nav:["Journal","Inner Life","Women","Culture","Living","Issue No. 01","Manifesto"],
    links:["#home","/en/inside","/en/women","/en/culture","/en/living","#issue","#manifesto"],
    kicker:"AN INDEPENDENT INTERNATIONAL WOMEN'S MAGAZINE",
    headline:"Your life.\nYour way.",
    intro:"For women choosing their own paths. Stories of inner freedom, culture, the courage to change and the beauty of becoming yourself.",
    explore:"ENTER THE WORLD OF BLUMWAY",
    cover:"WOMEN'S STORIES · IDEAS · CULTURE",
    note:"THE ART OF BECOMING",
    pillarsLabel:"THE WORLD OF BLUMWAY",
    pillarsTitle:"There is no single way to live.",
    pillarsIntro:"Six editorial worlds, one shared belief: you can be yourself and shape a story of your own.",
    pillars:[
      ["01","INSIDE","Inner Life","Psychology, self-discovery, our relationship with ourselves and the art of change.","/en/inside"],
      ["02","WOMEN","Women","Personal stories, portraits, interviews and experiences that inspire.","/en/women"],
      ["03","CULTURE","Culture","Books, art, cinema, design and ideas shaping the contemporary world.","/en/culture"],
      ["04","LIVING","Living","Travel, cities, spaces, style and the beauty of everyday life.","/en/living"],
      ["05","WORK & MONEY","Work & Money","Careers, entrepreneurship, financial independence and new possibilities.","/en/work-money"],
      ["06","BETWEEN THE LINES","Between the Lines","Essays, columns, letters and words that stay with us.","/en/between-the-lines"]
    ],
    manifestoLabel:"OUR PHILOSOPHY",
    manifesto:"There is no one right way to be a woman. There is your experience, your voice, your choices and your path. You are allowed to be a work in progress. You are allowed to do it your way.",
    manifestoSign:"BLUMWAY — THE ART OF BECOMING",
    issueLabel:"THE FIRST DIGITAL ISSUE · NO. 01",
    issueTitle:"Your life. Your way.",
    issueText:"The first BLUMWAY issue is about the freedom to choose yourself. Stories and conversations on change, intimacy, work, the body and finding your voice.",
    issueButton:"FIRST ISSUE IN THE MAKING",
    issueMeta:"SEASONAL PDF · UKRAINIAN / ENGLISH / RUSSIAN",
    footerLine:"An independent magazine for women",
    footerQuote:"Your path. Your voice. Your way.",
    footerNav:["Instagram","About","Back to top"],
    footerLinks:["https://www.instagram.com/","#manifesto","#home"]
  },
  ru: {
    top:"НЕЗАВИСИМЫЙ ЖЕНСКИЙ ЖУРНАЛ · КУЛЬТУРА · ИСТОРИИ · ИДЕИ",
    nav:["Журнал","Внутренний мир","Женщины","Культура","Жизнь","Выпуск № 01","Манифест"],
    links:["#home","/ru/inside","/ru/women","/ru/culture","/ru/living","#issue","#manifesto"],
    kicker:"НЕЗАВИСИМЫЙ МЕЖДУНАРОДНЫЙ ЖЕНСКИЙ ЖУРНАЛ",
    headline:"Можно\nпо-своему.",
    intro:"О женщинах, которые выбирают собственный путь. О внутренней свободе, культуре, смелости меняться и красоте быть собой.",
    explore:"ВОЙТИ В МИР BLUMWAY",
    cover:"ИСТОРИИ ЖЕНЩИН · ИДЕИ · КУЛЬТУРА",
    note:"THE ART OF BECOMING",
    pillarsLabel:"МИР BLUMWAY",
    pillarsTitle:"У жизни нет единого сценария.",
    pillarsIntro:"Шесть направлений, одна общая идея: можно быть собой и создавать собственную историю.",
    pillars:[
      ["01","INSIDE","Внутренний мир","Психология, самопознание, отношения с собой и искусство меняться.","/ru/inside"],
      ["02","WOMEN","Женщины","Личные истории, портреты, интервью и опыт, который вдохновляет.","/ru/women"],
      ["03","CULTURE","Культура","Книги, искусство, кино, дизайн и идеи современного мира.","/ru/culture"],
      ["04","LIVING","Жизнь","Путешествия, города, пространство, стиль и красота повседневности.","/ru/living"],
      ["05","WORK & MONEY","Дело и деньги","Карьера, своё дело, финансовая независимость и новые возможности.","/ru/work-money"],
      ["06","BETWEEN THE LINES","Между строк","Эссе, авторские колонки, письма и тексты, которые остаются с нами.","/ru/between-the-lines"]
    ],
    manifestoLabel:"НАША ФИЛОСОФИЯ",
    manifesto:"Не существует единственно правильного способа быть женщиной. Есть твой опыт, твой голос, твои решения и твой путь. Здесь можно быть в процессе. Здесь можно по-своему.",
    manifestoSign:"BLUMWAY — THE ART OF BECOMING",
    issueLabel:"ПЕРВЫЙ ЦИФРОВОЙ ВЫПУСК · № 01",
    issueTitle:"Можно по-своему",
    issueText:"Первый выпуск BLUMWAY — о праве выбирать себя. Истории, разговоры и тексты об изменениях, близости, работе, теле и собственном голосе.",
    issueButton:"ПЕРВЫЙ ВЫПУСК ГОТОВИТСЯ",
    issueMeta:"СЕЗОННЫЙ PDF · УКРАИНСКИЙ / АНГЛИЙСКИЙ / РУССКИЙ",
    footerLine:"Независимый журнал для женщин",
    footerQuote:"Твой путь. Твой голос. По-своему.",
    footerNav:["Instagram","Редакция","Наверх"],
    footerLinks:["https://www.instagram.com/","#manifesto","#home"]
  }
} as const;
const home = {uk:"/",en:"/en",ru:"/ru"};
const images = {
  hero:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85",
  inside:"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=800&q=80",
  women:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  culture:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  living:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
  work:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
  words:"https://images.unsplash.com/photo-1455390582262-044c988d7b5?auto=format&fit=crop&w=800&q=80",
  issue:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=85"
};
export default function EditorialHome({locale}:{locale:Locale}) {
 const t=copy[locale];
 const cards=t.pillars;
 return <main className="bw-site">
  <div className="bw-topline"><span>{t.top}</span><div className="bw-languages">{(["uk","en","ru"] as const).map(lang=><a key={lang} href={home[lang]} className={locale===lang?"is-current":""}>{lang.toUpperCase()}</a>)}</div></div>
  <header className="bw-masthead" id="home"><a className="bw-logo" href={home[locale]}>BLUMWAY</a><span className="bw-tagline">THE ART OF BECOMING</span></header>
  <nav className="bw-nav">{t.nav.map((item,i)=><a key={item} href={t.links[i]}>{item}</a>)}</nav>
  <section className="bw-hero">
   <div className="bw-hero-copy"><span className="bw-kicker">{t.kicker}</span><h1>{t.headline.split("\n").map((line,i)=><span key={i}>{line}</span>)}</h1><p>{t.intro}</p><a className="bw-hero-link" href="#pillars">{t.explore}<span>↓</span></a></div>
   <div className="bw-hero-photo"><img src={images.hero} alt="Портрет жінки у м'якому природному світлі"/><span className="bw-photo-caption">{t.cover}</span><span className="bw-photo-index">№ 01 / 2026</span></div>
  </section>
  <div className="bw-running-line"><span>{t.note}</span><span>·</span><span>МОЖНА ПО-СВОЄМУ</span><span>·</span><span>{t.note}</span></div>
  <section className="bw-pillars" id="pillars"><div className="bw-section-intro"><span className="bw-kicker">{t.pillarsLabel}</span><h2>{t.pillarsTitle}</h2><p>{t.pillarsIntro}</p></div>
   <div className="bw-pillar-grid">{cards.map((card,i)=><a className="bw-pillar" href={card[4]} key={card[0]}><div className="bw-pillar-image"><img src={[images.inside,images.women,images.culture,images.living,images.work,images.words][i]} alt="" loading="lazy"/></div><div className="bw-pillar-meta"><span>{card[0]} / {card[1]}</span><span>↗</span></div><h3>{card[2]}</h3><p>{card[3]}</p></a>)}</div>
  </section>
  <section className="bw-manifesto" id="manifesto"><div className="bw-manifesto-mark">“</div><span className="bw-kicker">{t.manifestoLabel}</span><p>{t.manifesto}</p><small>{t.manifestoSign}</small></section>
  <section className="bw-issue" id="issue"><div className="bw-issue-cover"><img src={images.issue} alt="Книги и печатный журнал в мягком естественном свете" loading="lazy"/><div className="bw-cover-wordmark">BLUMWAY<span>THE ART OF BECOMING</span><b>№ 01</b></div></div><div className="bw-issue-copy"><span className="bw-kicker">{t.issueLabel}</span><h2>{t.issueTitle}</h2><p>{t.issueText}</p><span className="bw-issue-status"><i/> {t.issueButton}</span><small>{t.issueMeta}</small></div></section>
  <footer className="bw-footer"><div className="bw-footer-top"><a className="bw-footer-logo" href={home[locale]}>BLUMWAY</a><p>{t.footerQuote}</p><span>{t.footerLine}</span></div><div className="bw-footer-bottom"><span>© {new Date().getFullYear()} BLUMWAY</span><span>THE ART OF BECOMING</span><div>{t.footerNav.map((item,i)=><a key={item} href={t.footerLinks[i]}>{item}</a>)}</div></div></footer>
 </main>;
}
