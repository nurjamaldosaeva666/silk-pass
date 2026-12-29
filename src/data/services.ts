import type { Localized } from '../types';

export const services: { status: 'concept' | 'planned'; name: Localized; text: Localized }[] = [
  {
    status: 'planned',
    name: { uz: 'eSIM', ru: 'eSIM', en: 'eSIM' },
    text: {
      uz: 'Kelgan zahoti internetga ulanish uchun QR orqali faollashtiriladigan raqamli SIM.',
      ru: 'Цифровая SIM с активацией по QR, чтобы быть на связи сразу по прибытии.',
      en: 'A digital SIM activated by QR code, so you are online on arrival.',
    },
  },
  {
    status: 'planned',
    name: { uz: 'Poyezd va transfer', ru: 'Поезда и трансфер', en: 'Trains and transfers' },
    text: {
      uz: 'Shaharlararo qatnov va transfer ma’lumotlarini bir joyga jamlash.',
      ru: 'Информация о поездах между городами и трансферах в одном месте.',
      en: 'Intercity rail and transfer information in one place.',
    },
  },
  {
    status: 'concept',
    name: { uz: 'Muzey pass', ru: 'Музейный пасс', en: 'Museum pass' },
    text: {
      uz: 'Ishtirok etuvchi muzey va yodgorliklar uchun yagona QR-chipta.',
      ru: 'Единый QR-билет для участвующих музеев и достопримечательностей.',
      en: 'A single QR ticket for participating museums and attractions.',
    },
  },
  {
    status: 'concept',
    name: { uz: 'AI sayohat yordamchisi', ru: 'AI-помощник', en: 'AI travel assistant' },
    text: {
      uz: 'Safar davomida savollarga bir necha tilda javob beradigan yordamchi.',
      ru: 'Помощник, отвечающий на вопросы в пути на нескольких языках.',
      en: 'A multilingual helper for questions along the way.',
    },
  },
];

export const roadmap: { when: Localized; text: Localized }[] = [
  {
    when: { uz: '1-chorak', ru: '1-й квартал', en: 'Q1' },
    text: { uz: 'API integratsiyalari va veb-ilovaning beta sinovi', ru: 'API-интеграции и бета-тест веб-приложения', en: 'API integrations and a beta web app' },
  },
  {
    when: { uz: '2-chorak', ru: '2-й квартал', en: 'Q2' },
    text: { uz: 'Aeroportlarda QR-kiosklar va eSIM tizimi', ru: 'QR-киоски в аэропортах и система eSIM', en: 'Airport QR kiosks and the eSIM system' },
  },
  {
    when: { uz: '3–4-chorak', ru: '3–4-й кварталы', en: 'Q3–Q4' },
    text: { uz: 'iOS va Android ilovalari, B2B hamkorlikni kengaytirish', ru: 'Приложения iOS и Android, расширение B2B-партнёрства', en: 'iOS and Android apps, more B2B partners' },
  },
];

export const faq: { q: Localized; a: Localized }[] = [
  {
    q: { uz: 'Hozir chipta yoki xizmat sotib olsam bo‘ladimi?', ru: 'Можно ли уже купить билет или услугу?', en: 'Can I buy a ticket or service today?' },
    a: {
      uz: 'Yo‘q. To‘lov va bron qilish hali ishga tushmagan.',
      ru: 'Нет. Оплата и бронирование ещё не запущены.',
      en: 'No. Payments and booking are not live yet.',
    },
  },
  {
    q: { uz: 'Bitta QR barcha muzeylarda ishlaydimi?', ru: 'Будет ли один QR действовать во всех музеях?', en: 'Will one QR code work at every museum?' },
    a: {
      uz: 'Pass faqat ishtirok etuvchi maskanlar uchun mo‘ljallangan; ro‘yxat hali tasdiqlanmagan.',
      ru: 'Пасс задуман только для участвующих объектов; их список пока не подтверждён.',
      en: 'The pass is meant for participating venues only; the list is not confirmed yet.',
    },
  },
  {
    q: { uz: 'Qaysi shaharlar qamrab olinadi?', ru: 'Какие города войдут?', en: 'Which cities will be covered?' },
    a: {
      uz: 'Avval Toshkent, Samarqand va Buxoro, keyin Xiva va Farg‘ona vodiysi rejalashtirilgan.',
      ru: 'Сначала Ташкент, Самарканд и Бухара, затем планируются Хива и Ферганская долина.',
      en: 'Tashkent, Samarkand and Bukhara first, then Khiva and the Fergana Valley are planned.',
    },
  },
];
