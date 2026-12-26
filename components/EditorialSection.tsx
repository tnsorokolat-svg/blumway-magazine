type Locale = "uk" | "en" | "ru";
const data = {
  uk: {
    back:"Повернутися до журналу", note:"Нові матеріали цього напрямку з’являтимуться тут у міру виходу. Ми готуємо перші редакційні історії BLUMWAY.",
    footer:"Незалежне міжнародне медіа",
    sections:{
      inside:["Свідомість і життя","01","Про внутрішній світ, психологію, уважність до себе та маленькі відкриття повсякденності.","Простір для розмов про те, що формує нас зсередини."],
      people:["Люди","02","Особисті історії, відверті інтерв’ю та досвід людей, які змінюють свій світ і надихають інших.","Кожна людина — окрема історія, варта бути почутою."],
      "creative-world":["Творчий світ","03","Книги, література, мистецтво, дизайн та ідеї, що формують сучасну культуру.","Досліджуємо творчість як спосіб мислити, відчувати й бачити інакше."],
      places:["Місця","04","Міста, подорожі, культури й простори, у яких відчувається характер часу та людей.","Подорожуємо не лише заради відстані, а й заради розуміння."]
    }
  },
  en: {
    back:"Back to the journal", note:"New stories in this section will appear here as they are published. We are preparing the first BLUMWAY editorial features.",
    footer:"An independent international media",
    sections:{
      inside:["Mind & Life","01","Exploring inner life, psychology, mindfulness and the small discoveries of everyday living.","A space for thoughtful conversations about what shapes us from within."],
      people:["People","02","Personal stories, candid interviews and the experiences of people who shape their worlds and inspire others.","Every person has a story worth hearing."],
      "creative-world":["Creative World","03","Books, literature, art, design and ideas shaping contemporary culture.","Exploring creativity as a way to think, feel and see differently."],
      places:["Places","04","Cities, journeys, cultures and spaces that reveal the character of their time and people.","We travel not only to cross distance, but to deepen understanding."]
    }
  },
  ru: {
    back:"Вернуться к журналу", note:"Новые материалы этого направления будут появляться здесь по мере публикации. Мы готовим первые редакционные истории BLUMWAY.",
    footer:"Независимое международное медиа",
    sections:{
      inside:["Сознание и жизнь","01","О внутреннем мире, психологии, внимании к себе и маленьких открытиях повседневности.","Пространство для разговоров о том, что формирует нас изнутри."],
      people:["Люди","02","Личные истории, откровенные интервью и опыт людей, которые меняют свой мир и вдохновляют других.","Каждый человек — отдельная история, достойная быть услышанной."],
      "creative-world":["Творческий мир","03","Книги, литература, искусство, дизайн и идеи, формирующие современную культуру.","Исследуем творчество как способ мыслить, чувствовать и видеть иначе."],
      places:["Места","04","Города, путешествия, культуры и пространства, в которых чувствуется характер времени и людей.","Путешествуем не только ради расстояния, но и ради понимания."]
    }
  }
} as const;
const home = {uk:"/",en:"/en",ru:"/ru"};
export default function EditorialSection({locale,slug}:{locale:Locale;slug:string}) {
  const item = data[locale].sections[slug as keyof typeof data.uk.sections];
  if (!item) return <main className="section-page"><a className="back-link" href={home[locale]}>{data[locale].back}</a><h1>BLUMWAY</h1></main>;
  return <main className="site-shell"><div className="topline"><span>BLUMWAY · THE ART OF BECOMING</span><div className="languages">{(["uk","en","ru"] as const).map(lang=><a key={lang} href={home[lang]} className={locale===lang?"active":""}>{lang.toUpperCase()}</a>)}</div></div><header className="masthead"><a className="wordmark" href={home[locale]}>BLUMWAY</a><div className="tagline">The Art of Becoming</div></header><section className="section-page"><a className="back-link" href={home[locale]}>← {data[locale].back}</a><div className="section-number">{item[1]} / BLUMWAY</div><h1>{item[0]}</h1><p className="section-intro">{item[2]}</p><div className="section-note"><p>{item[3]}</p><p>{data[locale].note}</p></div></section><footer className="section-footer"><span>© {new Date().getFullYear()} BLUMWAY</span><span>{data[locale].footer}</span></footer></main>;
}
