export type Locale = "uk" | "en" | "ru";

export type Article = {
  slug: string;
  section: string;
  date: string;
  readingTime: number;
  author: string;
  image: string;
  featured?: boolean;
  translations: Record<Locale, {
    title: string;
    excerpt: string;
    dek: string;
    body: string[];
    sectionLabel: string;
  }>;
};

export const articles: Article[] = [
  {
    slug: "choosing-yourself",
    section: "inside",
    date: "2026-12-26",
    readingTime: 6,
    author: "Редакція BLUMWAY",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85",
    featured: true,
    translations: {
      uk: {
        title: "Обирати себе — це не означає обирати лише себе",
        excerpt: "Про тихе мистецтво чути власні бажання, змінювати напрямок і не вимагати від себе готових відповідей.",
        dek: "Іноді найважливіше рішення не схоже на рішучий жест. Воно починається з паузи — і чесного запитання до себе.",
        sectionLabel: "Внутрішній світ",
        body: [
          "Ми звикли уявляти вибір себе як гучний момент: двері, які зачиняються, валізу біля порога, сміливе «ні» або нове життя з понеділка. Але найчастіше все відбувається тихіше. У звичайному дні раптом з’являється думка: я більше не хочу жити на автоматі.",
          "Обирати себе — не означає завжди ставити власні бажання вище за потреби інших. Це означає не викреслювати себе зі списку людей, про яких ти дбаєш. Помічати втому до того, як вона перетвориться на виснаження. Визнавати незгоду, навіть якщо поки не знаєш, що з нею робити. Дозволяти собі хотіти іншого.",
          "Іноді для цього потрібні великі зміни. Іноді — маленькі, майже непомітні рішення: не відповідати одразу, попросити про допомогу, відмовитися від зайвого зобов’язання, повернутися до заняття, яке колись приносило радість. Маленьке рішення не стає менш важливим лише тому, що його ніхто не помітив.",
          "Ми не завжди маємо чіткий план. Можна змінювати думку, пробувати, помилятися й починати знову. Власний шлях рідко нагадує пряму лінію. Частіше це розмова із собою, у якій з часом стає трохи більше чесності й трохи менше чужих очікувань.",
          "Можливо, обирати себе — це не знайти остаточну відповідь на запитання «хто я?». Це залишатися уважною до себе, поки відповідь змінюється. І пам’ятати: твоє життя не зобов’язане виглядати переконливо для стороннього спостерігача. Воно має бути твоїм."
        ]
      },
      en: {
        title: "Choosing Yourself Does Not Mean Choosing Only Yourself",
        excerpt: "On the quiet art of hearing your own wishes, changing direction and allowing yourself not to have all the answers.",
        dek: "The most important decision does not always look dramatic. Sometimes it begins with a pause — and an honest question.",
        sectionLabel: "Inner Life",
        body: [
          "We often imagine choosing ourselves as a dramatic moment: a door closing, a suitcase by the threshold, a brave no, or a completely new life starting on Monday. More often, it is quieter. In the middle of an ordinary day, a thought appears: I do not want to keep living on autopilot.",
          "Choosing yourself does not mean placing your wishes above everyone else's at all times. It means not leaving yourself off the list of people you care for. Noticing tiredness before it becomes exhaustion. Acknowledging that something feels wrong, even when you do not yet know what to do about it. Allowing yourself to want something different.",
          "Sometimes this asks for a major change. Sometimes it is a small, almost invisible decision: not replying immediately, asking for help, declining an unnecessary obligation, or returning to something that once made you feel alive. A small decision is not less meaningful because nobody sees it.",
          "We do not always have a clear plan. We are allowed to change our minds, experiment, make mistakes and begin again. A life of your own rarely follows a straight line. More often, it is an ongoing conversation with yourself, with a little more honesty and a little less room for other people's expectations.",
          "Perhaps choosing yourself is not about finding one final answer to the question, 'Who am I?' It is about staying attentive to yourself as the answer changes. Your life does not have to look convincing to an outside observer. It has to be yours."
        ]
      },
      ru: {
        title: "Выбирать себя — не значит выбирать только себя",
        excerpt: "О тихом искусстве слышать собственные желания, менять направление и не требовать от себя готовых ответов.",
        dek: "Самое важное решение не всегда выглядит как решительный жест. Иногда оно начинается с паузы и честного вопроса к себе.",
        sectionLabel: "Внутренний мир",
        body: [
          "Мы привыкли представлять выбор себя как громкий момент: закрывающуюся дверь, чемодан у порога, смелое «нет» или новую жизнь с понедельника. Но чаще всё происходит тише. Среди обычного дня вдруг появляется мысль: я больше не хочу жить на автопилоте.",
          "Выбирать себя — не значит всегда ставить собственные желания выше потребностей других. Это значит не вычёркивать себя из списка людей, о которых ты заботишься. Замечать усталость до того, как она превратится в истощение. Признавать несогласие, даже если пока не знаешь, что с ним делать. Позволять себе хотеть другого.",
          "Иногда для этого нужны большие перемены. Иногда — маленькие, почти незаметные решения: не отвечать сразу, попросить о помощи, отказаться от лишнего обязательства, вернуться к занятию, которое когда-то приносило радость. Маленькое решение не становится менее важным только потому, что его никто не заметил.",
          "У нас не всегда есть чёткий план. Можно менять мнение, пробовать, ошибаться и начинать заново. Собственный путь редко напоминает прямую линию. Чаще это разговор с собой, в котором со временем становится немного больше честности и немного меньше чужих ожиданий.",
          "Возможно, выбирать себя — не значит найти окончательный ответ на вопрос «кто я?». Это значит оставаться внимательной к себе, пока ответ меняется. И помнить: твоя жизнь не обязана выглядеть убедительно для стороннего наблюдателя. Она должна быть твоей."
        ]
      }
    }
  }
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesBySection(section: string) {
  return articles.filter((article) => article.section === section);
}
