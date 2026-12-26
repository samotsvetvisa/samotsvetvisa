/**
 * Причины отказов Tech Nation, digital technology: 51 дело, январь 2025 – декабрь 2026 года.
 * Источник: рассказы заявителей на открытом форуме discourse.tnvisaforum.org, собрано 26 декабря 2026 года.
 * Причины разложены в два прохода. В одном деле их бывает до семи, поэтому сумма больше 51.
 */
export const REFUSALS = 51;
export const REFUSALS_WITH_CRITERIA = 33;
export const REFUSALS_ON_MANDATORY = 32;

export const reasonCounts = {
  recognition: 35,
  letters: 33,
  own: 24,
  proof: 24,
  duty: 16,
  form: 14,
  company: 12,
  early: 12,
  salary: 11,
  novelty: 7,
} as const;

export type ReasonId = keyof typeof reasonCounts;
export type CheckedReason = Exclude<ReasonId, "salary" | "novelty">;

type Question = { reason: CheckedReason; text: string; options: readonly [string, string, string] };
type Advice = { start: string; label: string; seen: string; steps: readonly [string, string, string] };

export const reasonLabels: Record<"ru" | "en", Record<ReasonId, string>> = {
  ru: {
    recognition: "Признания вне работы нет или оно мелкое",
    letters: "Письма от своих или без фактов",
    own: "Успех команды вместо личного",
    proof: "Цифры нельзя проверить",
    duty: "Обычная работа по должности",
    company: "Компания не продуктовая или статус подрядчика",
    early: "Рано: мало пользователей, все за последний год",
    salary: "Зарплата обычная для рынка",
    form: "Длинные файлы, ссылки, не тот маршрут",
    novelty: "Новизны не видно",
  },
  en: {
    recognition: "No recognition outside work, or too small",
    letters: "Letters from insiders or without facts",
    own: "The team’s success, not the person’s",
    proof: "Figures nobody can check",
    duty: "Ordinary work for the job title",
    company: "Not a product-led company, or contractor status",
    early: "Too early: few users, everything from the last year",
    salary: "Pay is normal for the market",
    form: "Long files, links, wrong route",
    novelty: "No visible innovation",
  },
};

export const checkQuestions: Record<"ru" | "en", readonly Question[]> = {
  ru: [
    { reason: "recognition", text: "Вас звали выступить, судить или написать туда, где участников отбирают?", options: ["Да, хотя бы дважды за пять лет", "Один раз", "Выступаю там, где берут всех, или пока нигде"] },
    { reason: "proof", text: "Известно, из скольких человек Вас тогда выбрали?", options: ["Да, это написано у организатора", "Знаю примерно, документа нет", "Не знаю, или отбора не было"] },
    { reason: "letters", text: "Кто подпишет три рекомендации?", options: ["Люди из разных компаний, в отрасли их знают", "Один такой человек, остальные мои начальники", "Начальники и коллеги, или пока не знаю"] },
    { reason: "letters", text: "Автор письма опишет случай, который видел сам?", options: ["Да, каждый свой, с датой и результатом", "Кто-то один", "Напишут, что я отличный специалист"] },
    { reason: "own", text: "Закройте в документах название компании. Видно, что сделали лично Вы?", options: ["Да, у каждого результата", "У одного или двух", "Там общий успех команды"] },
    { reason: "duty", text: "Главный результат входил в Ваши обязанности?", options: ["Нет, этого от меня не ждали, и теперь этим пользуются другие", "Входил, но цифры заметно выше обычных", "Входил, я хорошо сделал свою работу"] },
    { reason: "company", text: "На чем зарабатывает компания, где Вы это сделали?", options: ["На своем цифровом продукте", "И на продукте, и на услугах", "На услугах, торговле, банковских процентах, или я там подрядчик"] },
    { reason: "proof", text: "Где эксперт проверит Ваши цифры?", options: ["На чужой странице: магазин приложений, репозиторий, отчет", "В письме клиента или партнера", "На моих скриншотах"] },
    { reason: "early", text: "Когда появились доказательства?", options: ["За несколько лет", "Почти все за последний год", "Почти все за последние три месяца"] },
    { reason: "form", text: "Как собраны документы?", options: ["Десять штук или меньше, каждый до трех страниц, все внутри файла", "Есть длинные файлы или ссылки на облако", "Еще не собирал"] },
  ],
  en: [
    { reason: "recognition", text: "Have you been invited to speak, judge or write somewhere that selects its people?", options: ["Yes, at least twice in five years", "Once", "Only where everyone is accepted, or nowhere yet"] },
    { reason: "proof", text: "Is it known how many people you were chosen from?", options: ["Yes, the organiser states it", "Roughly, with no document", "I don’t know, or nobody was turned away"] },
    { reason: "letters", text: "Who will sign the three recommendations?", options: ["People from different companies who are known in the sector", "One such person, the rest are my managers", "Managers and colleagues, or I don’t know yet"] },
    { reason: "letters", text: "Will each author describe something they saw themselves?", options: ["Yes, each a different episode with a date and a result", "One of them", "They will say I am an excellent specialist"] },
    { reason: "own", text: "Cover the company name in your documents. Can a reader see what you did?", options: ["Yes, for every result", "For one or two", "They show the team’s success"] },
    { reason: "duty", text: "Was your main result part of the job?", options: ["No, nobody expected it, and others use it now", "Yes, with figures well above the usual", "Yes, I did my job well"] },
    { reason: "company", text: "How does the company where you did it earn its money?", options: ["From its own digital product", "From a product and from services", "From services, retail or banking, or I am a contractor there"] },
    { reason: "proof", text: "Where can the assessor check your figures?", options: ["On someone else’s page: app store, repository, report", "In a letter from a client or partner", "In my screenshots"] },
    { reason: "early", text: "When did the evidence appear?", options: ["Over several years", "Almost all within the last year", "Almost all within the last three months"] },
    { reason: "form", text: "How is the bundle put together?", options: ["Ten documents or fewer, three pages each, everything inside the file", "Some files are long or link to a cloud folder", "I have not started yet"] },
  ],
};

export const checkAdvice: Record<"ru" | "en", Record<CheckedReason, Advice>> = {
  ru: {
    recognition: {
      start: "Начните с признания вне работы",
      label: "Признание вне работы",
      seen: `Эксперт ищет людей, которые заметили Вас сами. В ${reasonCounts.recognition} отказах из ${REFUSALS} таких следов не нашли или сочли мелкими: доклад на небольшой конференции, премия с неясным жюри, внутренняя награда, статья там, куда берут всех.`,
      steps: ["Выпишите, кто за пять лет отбирал лично Вас и сколько было желающих.", "Подайте две заявки туда, где могут отказать: на конференцию с программным комитетом, в жюри, в редакцию.", "Уберите из комплекта все, куда записывают по желанию."],
    },
    letters: {
      start: "Начните с рекомендаций",
      label: "Рекомендации",
      seen: `В ${reasonCounts.letters} отказах из ${REFUSALS} споткнулись на письмах: авторы из одной компании, похвала без случаев, вместо подписи вставленная картинка.`,
      steps: ["Найдите трех авторов из разных мест. Каждого знают в отрасли, и Вашу работу он знает не меньше года.", "Попросите каждого вспомнить свой случай: что сломалось, что сделали Вы, что изменилось.", "Подписывайте через сервис, который хранит историю подписи."],
    },
    own: {
      start: "Начните с личного вклада",
      label: "Личный вклад",
      seen: `В ${reasonCounts.own} отказах из ${REFUSALS} эксперт увидел успех команды и не нашел рядом заявителя. Раунд, рост, премия студии: чье это решение, из бумаг не ясно.`,
      steps: ["К каждому результату допишите одну фразу: что решили Вы, когда и как было до этого.", "Приложите след: авторство документа, коммит, схему с датой.", "Попросите подтвердить это человека, который Вам не начальник."],
    },
    proof: {
      start: "Начните с цифр, которые можно проверить",
      label: "Проверяемость",
      seen: `В ${reasonCounts.proof} отказах из ${REFUSALS} цифры держались на скриншотах и словах заявителя. В одном деле на первом скриншоте было 25 тысяч пользователей, на втором 78 человек.`,
      steps: ["Замените внутренние скриншоты на чужие страницы: магазин приложений, репозиторий, отчет, пресса.", "Чужой страницы нет? Возьмите письмо клиента с цифрой и датой.", "Сверьте каждое число во всех документах, где оно встречается."],
    },
    duty: {
      start: "Начните с того, чего от Вас не ждали",
      label: "Больше должности",
      seen: `В ${reasonCounts.duty} отказах из ${REFUSALS} написали примерно одно и то же: человек хорошо делает свою работу. Для визы талантов этого мало.`,
      steps: ["Найдите решение, которое никто не поручал.", "Покажите, кто стал так делать после Вас: коллеги, клиенты, чужие проекты.", "Сравните себя с сильными людьми на той же должности и напишите, в чем разница."],
    },
    company: {
      start: "Начните с вопроса, подходит ли компания",
      label: "Компания",
      seen: `Вклад в компанию засчитывают, если она живет со своего цифрового продукта. В ${reasonCounts.company} отказах из ${REFUSALS} подвели сервисная фирма, ритейл или статус подрядчика.`,
      steps: ["Посмотрите, на чем компания зарабатывает: на своем продукте или на услугах.", "Если на услугах, проверьте другие основания: инновация, работа для отрасли вне службы, исследования.", "Есть свой продукт с живыми пользователями? Соберите документы по нему."],
    },
    early: {
      start: "Начните со времени",
      label: "Время и масштаб",
      seen: `В ${reasonCounts.early} отказах из ${REFUSALS} следы собрались за последний год или продукт был совсем молодым: пилот, 700 пользователей, выступления перед самой подачей.`,
      steps: ["Найдите то, что было раньше: старые статьи, первые версии, письма с датами.", "Растяните новое: одно выступление сейчас, следующее летом.", "По продукту соберите рост по месяцам из источника, который Вам не принадлежит."],
    },
    form: {
      start: "Начните с оформления",
      label: "Оформление",
      seen: `В ${reasonCounts.form} отказах из ${REFUSALS} часть документов не стали смотреть или заметили не тот маршрут: файл длиннее трех страниц, папка в облаке, слишком много ссылок, Promise при стаже больше пяти лет.`,
      steps: ["Десять документов, каждый до трех страниц А4, все важное внутри файла.", "Перенесите в файл то, что лежит в облаке или по ссылке. Эксперт может туда не пойти.", "Стаж в технологиях больше пяти лет? Подготовьте объяснение, почему Вы идете по Exceptional Promise."],
    },
  },
  en: {
    recognition: {
      start: "Start with recognition outside work",
      label: "Recognition outside work",
      seen: `The assessor looks for people who noticed you on their own. In ${reasonCounts.recognition} of ${REFUSALS} refusals that trail was missing or too small: a talk at a minor conference, an award with an unclear jury, an internal prize, an article on a site that accepts everyone.`,
      steps: ["List who selected you personally in the last five years and how many others applied.", "Apply to two places that can say no: a conference with a programme committee, a jury, an editorial team.", "Take out anything people can simply sign up for."],
    },
    letters: {
      start: "Start with the letters",
      label: "Letters",
      seen: `Letters caused trouble in ${reasonCounts.letters} of ${REFUSALS} refusals: authors from one company, praise without episodes, a pasted image instead of a signature.`,
      steps: ["Find three authors from different places. Each is known in the sector and has known your work for at least a year.", "Ask each to recall their own episode: what broke, what you did, what changed.", "Sign through a service that keeps an audit trail."],
    },
    own: {
      start: "Start with your personal contribution",
      label: "Personal contribution",
      seen: `In ${reasonCounts.own} of ${REFUSALS} refusals the assessor saw the team’s success and could not find the applicant next to it. A funding round, growth, a studio award: the papers do not say whose decision it was.`,
      steps: ["Add one sentence to every result: what you decided, when, and how things stood before.", "Attach a trace: document authorship, a commit, a dated diagram.", "Ask someone who is not your manager to confirm it."],
    },
    proof: {
      start: "Start with figures that can be checked",
      label: "Proof",
      seen: `In ${reasonCounts.proof} of ${REFUSALS} refusals the figures rested on screenshots and the applicant’s own words. In one case the first screenshot showed 25 thousand users and the second showed 78.`,
      steps: ["Replace internal screenshots with other people’s pages: app store, repository, report, press.", "No such page? Use a client’s letter with a figure and a date.", "Check each number in every document where it appears."],
    },
    duty: {
      start: "Start with what nobody expected of you",
      label: "Beyond the job",
      seen: `In ${reasonCounts.duty} of ${REFUSALS} refusals the message was much the same: this person does their job well. A talent visa asks for more.`,
      steps: ["Find a decision nobody assigned to you.", "Show who works that way now because of you: colleagues, clients, other projects.", "Compare yourself with strong people in the same role and write down the difference."],
    },
    company: {
      start: "Start by asking whether the company fits",
      label: "Company",
      seen: `A contribution to a company counts when it lives off its own digital product. In ${reasonCounts.company} of ${REFUSALS} refusals the problem was a service firm, a retailer or contractor status.`,
      steps: ["Look at how the company earns: from its own product or from services.", "If it is services, test the other grounds: innovation, work for the sector outside your job, research.", "Do you have your own product with live users? Build the documents around it."],
    },
    early: {
      start: "Start with time",
      label: "Time and scale",
      seen: `In ${reasonCounts.early} of ${REFUSALS} refusals the trail came from the last year or the product was very young: a pilot, 700 users, talks given just before filing.`,
      steps: ["Look for what came earlier: old articles, first versions, dated emails.", "Spread the new activity out: one talk now, another in the summer.", "For a product, collect month-by-month growth from a source you do not control."],
    },
    form: {
      start: "Start with the format",
      label: "Format",
      seen: `In ${reasonCounts.form} of ${REFUSALS} refusals some documents were not read or the route was wrong: a file over three pages, a cloud folder, too many links, Promise with more than five years of experience.`,
      steps: ["Ten documents, up to three A4 pages each, with everything important inside the file.", "Move anything kept in a cloud folder or behind a link into the file. The assessor may not go there.", "More than five years in technology? Prepare the reason you are applying under Exceptional Promise."],
    },
  },
};
