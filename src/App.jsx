import React, { useEffect, useState } from 'react';

const translations = {
  uz: {
    nav: ['Xizmatlar', 'Texnologiyalar', 'Biz haqimizda', 'Savol-javob'],
    order: 'Buyurtma berish',
    badge: 'G‘oyangiz uchun raqamli hamkor',
    heroTitle: <>G‘oyangizni <span>raqamli olamga</span> olib chiqing.</>,
    heroText: 'Dizayn, web-dasturlash va AI yechimlari — biznesingizni keyingi bosqichga olib chiqadigan zamonaviy xizmatlar.',
    explore: 'Xizmatlarni ko‘rish',
    experience: 'yillik tajriba',
    directions: 'xizmat yo‘nalishi',
    online: 'masofaviy xizmat',
    servicesEyebrow: 'Nima taklif qilamiz',
    servicesTitle: <>Biznesingiz uchun <span>to‘liq yechimlar</span></>,
    servicesIntro: 'Kichik g‘oyadan tayyor raqamli mahsulotgacha — kerakli xizmat bir joyda.',
    technologiesEyebrow: 'Biz foydalanadigan vositalar',
    technologiesTitle: <>To‘g‘ri vosita. <span>Yaxshi natija.</span></>,
    technologiesIntro: 'Har bir loyiha uchun ishonchli va zamonaviy texnologiyalarni tanlaymiz.',
    aboutEyebrow: 'Tanishib qo‘ying',
    aboutTitle: <>Salom, men <br /><span>Muhammadqodir, Gulomov</span></>,
    aboutText: 'Dizayn va dasturlashga bo‘lgan qiziqishimni foydali raqamli mahsulotlarga aylantiraman. Har bir loyiha — puxta yondashuv, ochiq muloqot va sifatga e’tibor.',
    aboutPoints: ['Loyiha davomida bevosita aloqa', 'Har bir detalga e’tibor', 'Natijani vaqtida topshirish'],
    aboutContact: 'Men bilan bog‘lanish',
    processEyebrow: 'Oddiy va tushunarli',
    processTitle: <>Buyurtma qanday <span>ishlaydi?</span></>,
    steps: [
      ['01', 'Murojaat', 'G‘oyangiz va kerakli xizmat haqida yozing.'],
      ['02', 'Kelishuv', 'Talablar, muddat va narxni birgalikda aniqlaymiz.'],
      ['03', 'Ish jarayoni', 'Loyiha ustida ishlaymiz va jarayondan xabardor qilamiz.'],
      ['04', 'Topshirish', 'Tayyor ishni tekshirib, sizga topshiramiz.'],
    ],
    faqEyebrow: 'Savollaringiz bormi?',
    faqTitle: <>Ko‘p beriladigan <span>savollar</span></>,
    faqs: [
      ['Buyurtmani qanday beraman?', 'Pastdagi formani to‘ldiring. Telegram ochilgach, tayyor xabarni administratorga yuboring.'],
      ['Dizayn qancha vaqtda tayyor bo‘ladi?', 'Loyihaning murakkabligiga qarab belgilanadi. Oddiy dizayn buyurtmalari odatda 1–2 kunda topshiriladi.'],
      ['Saytni internetga joylashtirib berasizmi?', 'Ha. Hosting va domen tafsilotlari kelishilgach, tayyor saytni internetga joylashtirishda yordam beramiz.'],
      ['To‘lov qanday belgilanadi?', 'Narx loyiha hajmi va talablaringizga qarab kelishiladi. Buyurtmadan oldin barcha shartlarni aniq muhokama qilamiz.'],
    ],
    orderEyebrow: 'Birga boshlaymiz',
    orderTitle: <>Keyingi g‘oyangizni <span>muhokama qilaylik.</span></>,
    orderIntro: 'Formani to‘ldiring — buyurtma xabari Telegram orqali yuborishga tayyorlanadi.',
    name: 'Ismingiz',
    username: 'Telegram username',
    service: 'Qanday xizmat kerak?',
    budget: 'Taxminiy budjet',
    details: 'Loyiha haqida qisqacha',
    namePlaceholder: 'Ismingizni kiriting',
    usernamePlaceholder: '@username',
    detailsPlaceholder: 'G‘oyangiz, talablaringiz va muhim tafsilotlar...',
    chooseService: 'Xizmatni tanlang',
    budgetOptions: ['Kelishiladi', '100 000 – 300 000 so‘m', '300 000 – 700 000 so‘m', '$50 – $100', '$100 – $300', '$300+'],
    sendOrder: 'Telegramga yuborish',
    formNote: 'Telegram ochilgach, tayyorlangan xabarni yuborishni tasdiqlang.',
    newOrder: '🚀 YANGI BUYURTMA!',
    footerText: 'Dizayn, dasturlash va zamonaviy IT yechimlar — barchasi bir manzilda.',
    quickLinks: 'Tezkor havolalar',
    contact: 'Aloqa',
    hours: 'Har kuni · 20:00–23:00',
    copyright: 'Barcha huquqlar himoyalangan.',
    services: [
      {
        icon: '✳',
        title: 'Grafik dizayn',
        description: 'Brendingizni ajratib ko‘rsatadigan puxta vizual dizayn.',
        items: ['Logo va banner', 'Menyu va vizitka', 'Sertifikat va taklifnoma', 'CV, flayer va thumbnail', 'Rasmni yangilash'],
      },
      {
        icon: '⌘',
        title: 'Web dasturlash',
        description: 'Tezkor, moslashuvchan va foydalanuvchiga qulay web-saytlar.',
        items: ['Landing page', 'Biznes web-sayti', 'Korporativ sayt', 'Ko‘p sahifali loyiha', 'Saytni yangilash va joylash'],
      },
      {
        icon: '✧',
        title: 'AI yechimlar',
        description: 'Sun’iy intellekt yordamida ish jarayonini yengillashtiring.',
        items: ['AI yordamida dizayn', 'Rasm sifatini yaxshilash', 'ChatGPT va Gemini', 'Web-saytni takomillashtirish', 'IT loyiha bo‘yicha maslahat'],
      },
      {
        icon: '↗',
        title: 'Reklama',
        description: 'Loyihangizni ko‘proq odamlarga taniting.',
        items: ['Telegram kanal reklamasi', 'Web-sayt reklamasi', 'Loyiha haqida post', 'Doimiy reklama joylashuvi'],
      },
    ],
    groups: ['Dizayn xizmatlari', 'Web dasturlash', 'AI va reklama'],
    options: [
      ['Sertifikat dizayni', 'Logo va banner', 'Menyu dizayni', 'CV / Rezyume', 'Vizitka dizayni', 'Flayer dizayni', 'Jadval / Diagramma', 'Thumbnail', 'Taklifnoma / Badge', 'Rasmni yangilash'],
      ['Landing page', 'Biznes web-sayti', 'Korporativ web-sayt', 'Kengaytirilgan web-sayt', 'Saytni internetga joylash', 'Web-saytni yangilash'],
      ['Rasmni yangilash (AI)', 'Web-saytni yangilash (AI)', 'Telegram kanal reklamasi', 'Web-sayt reklamasi'],
    ],
  },
  ru: {
    nav: ['Услуги', 'Технологии', 'Обо мне', 'Вопросы'],
    order: 'Оставить заявку',
    badge: 'Цифровой партнёр для ваших идей',
    heroTitle: <>Превратим вашу идею <span>в цифровую реальность.</span></>,
    heroText: 'Дизайн, веб-разработка и решения на базе ИИ — современные услуги для развития вашего бизнеса.',
    explore: 'Наши услуги',
    experience: 'год опыта',
    directions: 'направления услуг',
    online: 'дистанционная работа',
    servicesEyebrow: 'Чем мы занимаемся',
    servicesTitle: <>Комплексные решения <span>для вашего бизнеса</span></>,
    servicesIntro: 'От идеи до готового цифрового продукта — нужные услуги в одном месте.',
    technologiesEyebrow: 'Наши инструменты',
    technologiesTitle: <>Нужный инструмент. <span>Отличный результат.</span></>,
    technologiesIntro: 'Для каждого проекта подбираем современные и надёжные технологии.',
    aboutEyebrow: 'Давайте знакомиться',
    aboutTitle: <>Привет, я <br/><span>Мухаммадкодир, Гуломов</span></>,
    aboutText: 'Я превращаю интерес к дизайну и разработке в полезные цифровые продукты. Каждый проект — это продуманный подход, открытое общение и внимание к качеству.',
    aboutPoints: ['Прямая связь во время работы', 'Внимание к каждой детали', 'Своевременная сдача проекта'],
    aboutContact: 'Связаться со мной',
    processEyebrow: 'Просто и понятно',
    processTitle: <>Как проходит <span>работа?</span></>,
    steps: [
      ['01', 'Заявка', 'Расскажите о своей идее и нужной услуге.'],
      ['02', 'Обсуждение', 'Вместе согласуем требования, сроки и стоимость.'],
      ['03', 'Работа', 'Работаем над проектом и держим вас в курсе.'],
      ['04', 'Сдача', 'Проверяем готовую работу и передаём вам.'],
    ],
    faqEyebrow: 'Остались вопросы?',
    faqTitle: <>Часто задаваемые <span>вопросы</span></>,
    faqs: [
      ['Как оформить заказ?', 'Заполните форму ниже. После открытия Telegram отправьте подготовленное сообщение администратору.'],
      ['Сколько времени занимает дизайн?', 'Срок зависит от сложности проекта. Простые заказы обычно выполняются за 1–2 дня.'],
      ['Вы размещаете сайт в интернете?', 'Да. После согласования хостинга и домена поможем опубликовать готовый сайт.'],
      ['Как определяется стоимость?', 'Цена зависит от объёма проекта и ваших требований. Все условия обсуждаем до начала работы.'],
    ],
    orderEyebrow: 'Начнём вместе',
    orderTitle: <>Обсудим вашу <span>следующую идею.</span></>,
    orderIntro: 'Заполните форму — заказ будет подготовлен для отправки через Telegram.',
    name: 'Ваше имя',
    username: 'Имя пользователя Telegram',
    service: 'Какая услуга нужна?',
    budget: 'Примерный бюджет',
    details: 'Кратко о проекте',
    namePlaceholder: 'Введите ваше имя',
    usernamePlaceholder: '@username',
    detailsPlaceholder: 'Ваша идея, требования и важные детали...',
    chooseService: 'Выберите услугу',
    budgetOptions: ['Договорная', '100 000 – 300 000 сум', '300 000 – 700 000 сум', '$50 – $100', '$100 – $300', '$300+'],
    sendOrder: 'Отправить в Telegram',
    formNote: 'Когда откроется Telegram, подтвердите отправку подготовленного сообщения.',
    newOrder: '🚀 НОВЫЙ ЗАКАЗ!',
    footerText: 'Дизайн, разработка и современные IT-решения — всё в одном месте.',
    quickLinks: 'Быстрые ссылки',
    contact: 'Контакты',
    hours: 'Ежедневно · 20:00–23:00',
    copyright: 'Все права защищены.',
    services: [
      { icon: '✳', title: 'Графический дизайн', description: 'Продуманный визуальный дизайн, который выделит ваш бренд.', items: ['Логотип и баннер', 'Меню и визитки', 'Сертификаты и приглашения', 'Резюме, флаеры и обложки', 'Обновление фотографий'] },
      { icon: '⌘', title: 'Веб-разработка', description: 'Быстрые, адаптивные и удобные сайты.', items: ['Landing page', 'Сайт для бизнеса', 'Корпоративный сайт', 'Многостраничный проект', 'Обновление и публикация сайта'] },
      { icon: '✧', title: 'Решения на базе ИИ', description: 'Упростите рабочий процесс с помощью искусственного интеллекта.', items: ['Дизайн с помощью ИИ', 'Улучшение качества фото', 'ChatGPT и Gemini', 'Улучшение сайта', 'Консультация по IT-проекту'] },
      { icon: '↗', title: 'Реклама', description: 'Расскажите о своём проекте большему числу людей.', items: ['Реклама в Telegram-канале', 'Реклама сайта', 'Публикация о проекте', 'Постоянное размещение'] },
    ],
    groups: ['Дизайн', 'Веб-разработка', 'ИИ и реклама'],
    options: [
      ['Дизайн сертификата', 'Логотип и баннер', 'Дизайн меню', 'Резюме', 'Дизайн визитки', 'Дизайн флаера', 'Таблица / Диаграмма', 'Обложка', 'Приглашение / Бейдж', 'Обновление фото'],
      ['Landing page', 'Сайт для бизнеса', 'Корпоративный сайт', 'Расширенный сайт', 'Публикация сайта', 'Обновление сайта'],
      ['Обновление фото (ИИ)', 'Обновление сайта (ИИ)', 'Реклама в Telegram', 'Реклама сайта'],
    ],
  },
  en: {
    nav: ['Services', 'Technologies', 'About', 'FAQ'],
    order: 'Start a project',
    badge: 'Your creative digital partner',
    heroTitle: <>Bring your ideas <span>to the digital world.</span></>,
    heroText: 'Design, web development, and AI solutions — modern services to move your business forward.',
    explore: 'Explore services',
    experience: 'year of experience',
    directions: 'service categories',
    online: 'remote service',
    servicesEyebrow: 'What we do',
    servicesTitle: <>Complete solutions <span>for your business</span></>,
    servicesIntro: 'From a small idea to a finished digital product — find the right service in one place.',
    technologiesEyebrow: 'Tools we use',
    technologiesTitle: <>The right tools. <span>Better results.</span></>,
    technologiesIntro: 'We choose modern, reliable technologies for every project.',
    aboutEyebrow: 'A little introduction',
    aboutTitle: <>Hi, I’m <br /><span>Muhammadqodir,Gulomov</span></>,
    aboutText: 'I turn my passion for design and development into useful digital products. Every project gets a thoughtful approach, clear communication, and a focus on quality.',
    aboutPoints: ['Direct communication throughout', 'Care for every detail', 'On-time delivery'],
    aboutContact: 'Get in touch',
    processEyebrow: 'Simple and transparent',
    processTitle: <>How does it <span>work?</span></>,
    steps: [
      ['01', 'Get in touch', 'Tell us about your idea and the service you need.'],
      ['02', 'Plan together', 'We agree on requirements, timeline, and budget.'],
      ['03', 'Build', 'We work on your project and keep you updated.'],
      ['04', 'Deliver', 'We review the finished work and hand it over.'],
    ],
    faqEyebrow: 'Have questions?',
    faqTitle: <>Frequently asked <span>questions</span></>,
    faqs: [
      ['How do I place an order?', 'Fill in the form below. When Telegram opens, send the prepared message to the administrator.'],
      ['How long does design take?', 'It depends on the project. Simple design requests are usually delivered within 1–2 days.'],
      ['Can you publish my website?', 'Yes. Once hosting and domain details are agreed, we can help publish your website.'],
      ['How is pricing determined?', 'Pricing depends on the project scope and your requirements. We discuss all terms before work begins.'],
    ],
    orderEyebrow: 'Let’s get started',
    orderTitle: <>Let’s talk about your <span>next big idea.</span></>,
    orderIntro: 'Fill in the form and your request will be prepared to send through Telegram.',
    name: 'Your name',
    username: 'Telegram username',
    service: 'What service do you need?',
    budget: 'Estimated budget',
    details: 'A little about your project',
    namePlaceholder: 'Enter your name',
    usernamePlaceholder: '@username',
    detailsPlaceholder: 'Your idea, requirements, and important details...',
    chooseService: 'Choose a service',
    budgetOptions: ['To be discussed', '100,000 – 300,000 UZS', '300,000 – 700,000 UZS', '$50 – $100', '$100 – $300', '$300+'],
    sendOrder: 'Send via Telegram',
    formNote: 'When Telegram opens, confirm sending the prepared message.',
    newOrder: '🚀 NEW PROJECT REQUEST!',
    footerText: 'Design, development, and modern IT solutions — all in one place.',
    quickLinks: 'Quick links',
    contact: 'Contact',
    hours: 'Daily · 20:00–23:00',
    copyright: 'All rights reserved.',
    services: [
      { icon: '✳', title: 'Graphic design', description: 'Thoughtful visuals that help your brand stand out.', items: ['Logo and banner', 'Menus and business cards', 'Certificates and invitations', 'CVs, flyers, and thumbnails', 'Photo restoration'] },
      { icon: '⌘', title: 'Web development', description: 'Fast, responsive, and user-friendly websites.', items: ['Landing page', 'Business website', 'Corporate website', 'Multi-page project', 'Website updates and launch'] },
      { icon: '✧', title: 'AI solutions', description: 'Make your workflow easier with practical AI tools.', items: ['AI-assisted design', 'Photo enhancement', 'ChatGPT and Gemini', 'Website improvements', 'IT project guidance'] },
      { icon: '↗', title: 'Advertising', description: 'Introduce your project to a wider audience.', items: ['Telegram channel promotion', 'Website advertising', 'Project feature post', 'Ongoing ad placement'] },
    ],
    groups: ['Design services', 'Web development', 'AI and advertising'],
    options: [
      ['Certificate design', 'Logo and banner', 'Menu design', 'CV / Resume', 'Business card design', 'Flyer design', 'Table / Chart', 'Thumbnail', 'Invitation / Badge', 'Photo restoration'],
      ['Landing page', 'Business website', 'Corporate website', 'Advanced website', 'Website deployment', 'Website redesign'],
      ['AI photo enhancement', 'AI website improvements', 'Telegram channel advertising', 'Website advertising'],
    ],
  },
};

const technologies = ['Figma', 'Canva', 'React', 'JavaScript', 'HTML & CSS', 'Next.js', 'ChatGPT', 'Gemini'];
const heroImage = new URL('../image copy.png', import.meta.url).href;
const profileImage = new URL('../image.png', import.meta.url).href;

function readSetting(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
}

function App() {
  const [language, setLanguage] = useState(() => {
    const saved = readSetting('site-language', 'uz');
    return translations[saved] ? saved : 'uz';
  });
  const [theme, setTheme] = useState(() => readSetting('site-theme', 'dark') === 'light' ? 'light' : 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('site-language', language);
      window.localStorage.setItem('site-theme', theme);
    } catch (error) {
      console.warn('Could not save site preferences.', error);
    }
  }, [language, theme]);

  useEffect(() => {
    const updateScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  function submitOrder(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    let username = String(formData.get('username')).trim();
    if (username && !username.startsWith('@')) username = `@${username}`;
    const message = `${copy.newOrder}

👤 ${copy.name}: ${String(formData.get('name')).trim()}
📱 Telegram: ${username}
🛠 ${copy.service}: ${formData.get('service')}
💰 ${copy.budget}: ${formData.get('budget')}

📝 ${copy.details}:
${String(formData.get('details')).trim()}`;
    window.open(`https://t.me/MUXAMMAD_QODIR?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="DEVELOPER X DESIGN home">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>DEVELOPER <b>X DESIGN</b></span>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '×' : '☰'}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#services" onClick={() => setMenuOpen(false)}>{copy.nav[0]}</a>
          <a href="#technologies" onClick={() => setMenuOpen(false)}>{copy.nav[1]}</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>{copy.nav[2]}</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>{copy.nav[3]}</a>
        </nav>
        <div className="header-controls">
          <label className="sr-only" htmlFor="language">Language</label>
          <select id="language" className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
            {theme === 'dark' ? '☼' : '☾'}
          </button>
          <a className="button button-small header-order" href="#order">{copy.order}<span aria-hidden="true"> ↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero" id="home" style={{ '--hero-image': `url("${heroImage}")` }}>
          <div className="hero-copy section-wrap">
            <div className="eyebrow"><span className="status-dot" />{copy.badge}</div>
            <h1>{copy.heroTitle}</h1>
            <p className="hero-description">{copy.heroText}</p>
            <div className="hero-actions">
              <a className="button" href="#order">{copy.order}<span aria-hidden="true"> ↗</span></a>
              <a className="text-link" href="#services">{copy.explore}<span aria-hidden="true"> ↓</span></a>
            </div>
            <div className="hero-stats">
              <div><strong>1<span>+</span></strong><small>{copy.experience}</small></div>
              <div><strong>04</strong><small>{copy.directions}</small></div>
              <div><strong>100<span>%</span></strong><small>{copy.online}</small></div>
            </div>
          </div>
          <div className="hero-image-note"><span className="status-dot" />Design · Develop · Deliver</div>
          <span className="hero-orb orb-one" />
          <span className="hero-orb orb-two" />
        </section>

        <section className="section section-wrap" id="services">
          <div className="section-heading">
            <div className="eyebrow">{copy.servicesEyebrow}</div>
            <h2>{copy.servicesTitle}</h2>
            <p>{copy.servicesIntro}</p>
          </div>
          <div className="service-grid">
            {copy.services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-top"><span className="service-icon">{service.icon}</span><span className="service-number">0{index + 1}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>{service.items.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul>
                <a className="card-link" href="#order">{copy.order}<span aria-hidden="true"> →</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="technology-section" id="technologies">
          <div className="section-wrap technology-layout">
            <div className="section-heading">
              <div className="eyebrow">{copy.technologiesEyebrow}</div>
              <h2>{copy.technologiesTitle}</h2>
              <p>{copy.technologiesIntro}</p>
            </div>
            <div className="technology-list">{technologies.map((technology, index) => <div className="technology-pill" key={technology}><span>0{index + 1}</span>{technology}</div>)}</div>
          </div>
        </section>

        <section className="section section-wrap about-section" id="about">
          <div className="about-photo">
            <img src={profileImage} alt="Muhammadqodir G‘ulomov" loading="lazy" />
            <div className="photo-caption"><span className="status-dot" />Available for projects</div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">{copy.aboutEyebrow}</div>
            <h2>{copy.aboutTitle}</h2>
            <p>{copy.aboutText}</p>
            <ul className="about-points">{copy.aboutPoints.map((point) => <li key={point}><span>✓</span>{point}</li>)}</ul>
            <a className="button button-outline" href="https://t.me/MUXAMMAD_QODIR" target="_blank" rel="noreferrer">{copy.aboutContact}<span aria-hidden="true"> ↗</span></a>
          </div>
        </section>

        <section className="process-section">
          <div className="section section-wrap">
            <div className="section-heading">
              <div className="eyebrow">{copy.processEyebrow}</div>
              <h2>{copy.processTitle}</h2>
            </div>
            <div className="steps-grid">{copy.steps.map(([number, title, description]) => <article className="step-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>

        <section className="section section-wrap faq-section" id="faq">
          <div className="section-heading">
            <div className="eyebrow">{copy.faqEyebrow}</div>
            <h2>{copy.faqTitle}</h2>
          </div>
          <div className="faq-list">{copy.faqs.map(([question, answer], index) => <article className={openFaq === index ? 'faq-item is-open' : 'faq-item'} key={question}>
            <button type="button" className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><span className="faq-icon">{openFaq === index ? '−' : '+'}</span></button>
            {openFaq === index && <p className="faq-answer">{answer}</p>}
          </article>)}</div>
        </section>

        <section className="order-section" id="order">
          <div className="section-wrap order-layout">
            <div className="order-copy">
              <div className="eyebrow">{copy.orderEyebrow}</div>
              <h2>{copy.orderTitle}</h2>
              <p>{copy.orderIntro}</p>
              <a className="direct-contact" href="https://t.me/MUXAMMAD_QODIR" target="_blank" rel="noreferrer"><span className="telegram-icon">↗</span><span><small>Telegram</small><b>@MUXAMMAD_QODIR</b></span></a>
              <div className="working-hours"><span>◷</span>{copy.hours}</div>
            </div>
            <form className="order-form" onSubmit={submitOrder}>
              <div className="form-row">
                <label>{copy.name}<input name="name" type="text" placeholder={copy.namePlaceholder} autoComplete="name" required /></label>
                <label>{copy.username}<input name="username" type="text" placeholder={copy.usernamePlaceholder} required /></label>
              </div>
              <label>{copy.service}
                <select name="service" defaultValue="" required>
                  <option value="" disabled>{copy.chooseService}</option>
                  {copy.options.map((group, groupIndex) => <optgroup label={copy.groups[groupIndex]} key={copy.groups[groupIndex]}>{group.map((option) => <option key={option} value={option}>{option}</option>)}</optgroup>)}
                </select>
              </label>
              <label>{copy.budget}<select name="budget" defaultValue={copy.budgetOptions[0]}>{copy.budgetOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>{copy.details}<textarea name="details" rows="4" placeholder={copy.detailsPlaceholder} required /></label>
              <button className="button form-submit" type="submit">{copy.sendOrder}<span aria-hidden="true"> ↗</span></button>
              <p className="form-note">{copy.formNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark">&lt;/&gt;</span><span>DEVELOPER <b>X DESIGN</b></span></a><p>{copy.footerText}</p></div>
          <div className="footer-column"><h3>{copy.quickLinks}</h3><a href="#services">{copy.nav[0]}</a><a href="#technologies">{copy.nav[1]}</a><a href="#about">{copy.nav[2]}</a><a href="#faq">{copy.nav[3]}</a></div>
          <div className="footer-column"><h3>{copy.contact}</h3><a href="https://t.me/MUXAMMAD_QODIR" target="_blank" rel="noreferrer">@MUXAMMAD_QODIR</a><a href="tel:+998996365131">+998 99 636 51 31</a><a href="https://www.instagram.com/developerxdesign/" target="_blank" rel="noreferrer">Instagram ↗</a><span>{copy.hours}</span></div>
          <div className="footer-column"><h3>Kuzatib borish uchun</h3><a href="https://t.me/developer_x_design" target="_blank" rel="noreferrer">Telegram: @developer_x_design</a><a href="https://www.instagram.com/developerxdesign/" target="_blank" rel="noreferrer">Instagram: @developerxdesign</a></div>
        </div>
        <div className="section-wrap footer-bottom"><span>© 2026 DEVELOPER X DESIGN. {copy.copyright}</span><a href="https://t.me/developer_x_design" target="_blank" rel="noreferrer">Made with care <span>✳</span></a></div>
      </footer>
      {showTop && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
    </>
  );
}

export default App;