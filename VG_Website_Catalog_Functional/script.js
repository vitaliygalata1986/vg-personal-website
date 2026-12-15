"use strict";
const translations = {
  "title": {
    "uk": "VG Web Developer — Індивідуальне навчання веброзробки",
    "en": "VG Web Developer — One-to-one web development lessons",
    "ru": "VG Web Developer — Индивидуальное обучение веб-разработке"
  },
  "skip": {
    "uk": "Перейти до вмісту",
    "en": "Skip to content",
    "ru": "Перейти к содержанию"
  },
  "home": {
    "uk": "Головна",
    "en": "Home",
    "ru": "Главная"
  },
  "projects": {
    "uk": "Проєкти",
    "en": "Projects",
    "ru": "Проекты"
  },
  "services": {
    "uk": "Послуги",
    "en": "Services",
    "ru": "Услуги"
  },
  "learn": {
    "uk": "Навчання",
    "en": "Learning",
    "ru": "Обучение"
  },
  "contacts": {
    "uk": "Контакти",
    "en": "Contact",
    "ru": "Контакты"
  },
  "menu": {
    "uk": "Меню",
    "en": "Menu",
    "ru": "Меню"
  },
  "name": {
    "uk": "Віталій Галата",
    "en": "Vitaliy Galata",
    "ru": "Виталий Галата"
  },
  "hero": {
    "uk": "Індивідуальне навчання веброзробки",
    "en": "One-to-one web development lessons",
    "ru": "Индивидуальное обучение веб-разработке"
  },
  "lead": {
    "uk": "Адаптована програма, практичні завдання та їх перевірка. Опануйте сучасні технології веброзробки у зручному для вас форматі.",
    "en": "A tailored programme, practical exercises and feedback. Learn modern web development technologies in a format that suits you.",
    "ru": "Адаптированная программа, практические задания и их проверка. Осваивайте современные технологии веб-разработки в удобном для вас формате."
  },
  "choose": {
    "uk": "Обрати напрям навчання",
    "en": "Choose a learning track",
    "ru": "Выбрать направление обучения"
  },
  "book": {
    "uk": "Записатися на заняття",
    "en": "Arrange a lesson",
    "ru": "Записаться на занятие"
  },
  "price": {
    "uk": "350 грн / 60 хв",
    "en": "UAH 350 / 60 min",
    "ru": "350 грн / 60 мин"
  },
  "price_label": {
    "uk": "Стандартне та пробне заняття",
    "en": "Standard and trial lessons",
    "ru": "Стандартное и пробное занятие"
  },
  "about": {
    "uk": "Про мене",
    "en": "About me",
    "ru": "Обо мне"
  },
  "bio": {
    "uk": "Займаюся веброзробкою, створенням вебсайтів та інтернет-магазинів, а також інтеграцією AI-рішень у цифрові продукти. Поєдную практичний досвід розробки з навчанням, допомагаючи опановувати сучасні технології та застосовувати їх у власних проєктах.",
    "en": "I work in web development, building websites and online stores and integrating AI solutions into digital products. I combine practical development experience with teaching to help learners use modern technologies in their own projects.",
    "ru": "Занимаюсь веб-разработкой, созданием сайтов и интернет-магазинов, а также интеграцией AI-решений в цифровые продукты. Сочетаю практический опыт разработки с обучением, помогая осваивать современные технологии и применять их в собственных проектах."
  },
  "web": {
    "uk": "Веброзробка",
    "en": "Web development",
    "ru": "Веб-разработка"
  },
  "ai_short": {
    "uk": "AI-інтеграція",
    "en": "AI integration",
    "ru": "AI-интеграция"
  },
  "directions": {
    "uk": "Напрями навчання",
    "en": "Learning tracks",
    "ru": "Направления обучения"
  },
  "more": {
    "uk": "Дізнатися більше",
    "en": "Learn more",
    "ru": "Узнать больше"
  },
  "all": {
    "uk": "Переглянути всі напрями",
    "en": "View all tracks",
    "ru": "Посмотреть все направления"
  },
  "catalog_notice": {
    "uk": "У каталозі доступні 3 навчальні напрями. Решта — згодом.",
    "en": "The catalogue includes 3 learning tracks. The rest are coming later.",
    "ru": "В каталоге доступны 3 направления обучения. Остальные — позже."
  },
  "webservices": {
    "uk": "Послуги веброзробки",
    "en": "Web development services",
    "ru": "Услуги веб-разработки"
  },
  "selected": {
    "uk": "Вибрані проєкти",
    "en": "Selected projects",
    "ru": "Избранные проекты"
  },
  "portfolio": {
    "uk": "Вебсайт / портфоліо",
    "en": "Website / portfolio",
    "ru": "Веб-сайт / портфолио"
  },
  "view_projects": {
    "uk": "Переглянути проєкти",
    "en": "View projects",
    "ru": "Посмотреть проекты"
  },
  "ready": {
    "uk": "Готові розпочати навчання?",
    "en": "Ready to start learning?",
    "ru": "Готовы начать обучение?"
  },
  "ready_body": {
    "uk": "Оберіть цікавий для вас напрям, отримайте індивідуальну програму та розвивайте практичні навички веброзробки.",
    "en": "Choose a track that interests you, get a tailored programme and develop practical web development skills.",
    "ru": "Выберите интересующее вас направление, получите индивидуальную программу и развивайте практические навыки веб-разработки."
  },
  "go_learn": {
    "uk": "Перейти до навчання",
    "en": "Explore learning",
    "ru": "Перейти к обучению"
  },
  "navigation": {
    "uk": "Навігація",
    "en": "Navigation",
    "ru": "Навигация"
  },
  "booking_notice": {
    "uk": "Запис поки недоступний: контакти уточнюються.",
    "en": "Booking is not yet available: contact details are awaiting confirmation.",
    "ru": "Запись пока недоступна: контактные данные уточняются."
  },
  "contacts_pending": {
    "uk": "Контакти — після підтвердження. Запис поки недоступний.",
    "en": "Contact details are awaiting confirmation. Booking is not yet available.",
    "ru": "Контакты — после подтверждения. Запись пока недоступна."
  },
  "future": {
    "uk": "Детальні сторінки — згодом. Товар і кошик не передбачені ТЗ.",
    "en": "Details pages are coming later. Product and cart are not part of the specification.",
    "ru": "Подробные страницы — позже. Товар и корзина не предусмотрены ТЗ."
  },
  "up": {
    "uk": "Вгору",
    "en": "Back to top",
    "ru": "Наверх"
  },
  "pending": {
    "uk": "Ще недоступно",
    "en": "Not yet available",
    "ru": "Пока недоступно"
  },
  "portfolio_notice": {
    "uk": "Повна сторінка портфоліо ще недоступна.",
    "en": "The full portfolio page is not yet available.",
    "ru": "Полная страница портфолио пока недоступна."
  },
  "services_notice": {
    "uk": "Детальна сторінка послуг ще недоступна.",
    "en": "The full services page is not yet available.",
    "ru": "Подробная страница услуг пока недоступна."
  },
  "portrait_alt": {
    "uk": "Портрет Віталія Галати",
    "en": "Portrait of Vitaliy Galata",
    "ru": "Портрет Виталия Галаты"
  },
  "workspace_alt": {
    "uk": "Іміджева фотографія клавіатури VG на робочому столі",
    "en": "VG keyboard brand image on a desk",
    "ru": "Имиджевое фото клавиатуры VG на рабочем столе"
  },
  "main_nav": {
    "uk": "Головна навігація",
    "en": "Main navigation",
    "ru": "Главная навигация"
  },
  "footer_nav": {
    "uk": "Навігація в підвалі",
    "en": "Footer navigation",
    "ru": "Навигация в подвале"
  },
  "languages": {
    "uk": "Мова сайту",
    "en": "Site language",
    "ru": "Язык сайта"
  },
  "track_html": {
    "uk": "Структура вебсторінок і семантична розмітка.",
    "en": "Web page structure and semantic markup.",
    "ru": "Структура веб-страниц и семантическая разметка."
  },
  "track_css": {
    "uk": "Адаптивна верстка, стилі та сучасні макети.",
    "en": "Responsive layouts, styling and modern design.",
    "ru": "Адаптивная вёрстка, стили и современные макеты."
  },
  "track_javascript": {
    "uk": "Інтерактивність, логіка та робота з DOM.",
    "en": "Interactivity, logic and working with the DOM.",
    "ru": "Интерактивность, логика и работа с DOM."
  },
  "track_react": {
    "uk": "Компонентні інтерфейси та сучасні застосунки.",
    "en": "Component-based interfaces and modern applications.",
    "ru": "Компонентные интерфейсы и современные приложения."
  },
  "track_php": {
    "uk": "Основи серверного програмування.",
    "en": "Fundamentals of server-side programming.",
    "ru": "Основы серверного программирования."
  },
  "track_wordpress": {
    "uk": "Створення сайтів, теми та плагіни.",
    "en": "Building websites, themes and plugins.",
    "ru": "Создание сайтов, темы и плагины."
  },
  "track_shopify": {
    "uk": "Інтернет-магазини та налаштування продажів.",
    "en": "Online stores and sales configuration.",
    "ru": "Интернет-магазины и настройка продаж."
  },
  "ecommerce": {
    "uk": "E-commerce",
    "en": "E-commerce",
    "ru": "E-commerce"
  },
  "ai_full": {
    "uk": "AI та автоматизація",
    "en": "AI and automation",
    "ru": "AI и автоматизация"
  },
  "service_web": {
    "uk": "Розробка сучасних адаптивних вебсайтів та вебзастосунків.",
    "en": "Modern, responsive websites and web applications.",
    "ru": "Разработка современных адаптивных сайтов и веб-приложений."
  },
  "service_commerce": {
    "uk": "Створення інтернет-магазинів та налаштування онлайн-продажів.",
    "en": "Online stores and sales configuration.",
    "ru": "Создание интернет-магазинов и настройка онлайн-продаж."
  },
  "service_ai": {
    "uk": "Інтеграція AI-рішень та автоматизація цифрових процесів.",
    "en": "AI integration and digital process automation.",
    "ru": "Интеграция AI-решений и автоматизация цифровых процессов."
  },
  "image_zenbev": {
    "uk": "Скриншот сайту Zenbev",
    "en": "Screenshot of Zenbev website",
    "ru": "Скриншот сайта Zenbev"
  },
  "open_zenbev": {
    "uk": "Відкрити оригінальний скриншот Zenbev",
    "en": "Open original screenshot of Zenbev",
    "ru": "Открыть оригинальный скриншот Zenbev"
  },
  "image_ai4ci": {
    "uk": "Скриншот сайту AI4CI",
    "en": "Screenshot of AI4CI website",
    "ru": "Скриншот сайта AI4CI"
  },
  "open_ai4ci": {
    "uk": "Відкрити оригінальний скриншот AI4CI",
    "en": "Open original screenshot of AI4CI",
    "ru": "Открыть оригинальный скриншот AI4CI"
  },
  "image_delicious": {
    "uk": "Скриншот сайту Delicious Cafe",
    "en": "Screenshot of Delicious Cafe website",
    "ru": "Скриншот сайта Delicious Cafe"
  },
  "open_delicious": {
    "uk": "Відкрити оригінальний скриншот Delicious Cafe",
    "en": "Open original screenshot of Delicious Cafe",
    "ru": "Открыть оригинальный скриншот Delicious Cafe"
  },
  "catalog": {
    "uk": "Каталог",
    "en": "Catalogue",
    "ru": "Каталог"
  },
  "catalog_title": {
    "uk": "Каталог послуг і навчання",
    "en": "Services and learning catalogue",
    "ru": "Каталог услуг и обучения"
  },
  "catalog_intro": {
    "uk": "Переглядайте доступні послуги та напрями навчання, обирайте те, що відповідає вашим цілям.",
    "en": "Explore services and learning tracks that match your goals.",
    "ru": "Просматривайте доступные услуги и направления обучения, выбирайте то, что соответствует вашим целям."
  },
  "catalog_stage": {
    "uk": "Каталог · 6 позицій",
    "en": "Catalogue · 6 items",
    "ru": "Каталог · 6 позиций"
  },
  "catalog_controls": {
    "uk": "Пошук за назвою. Під час сортування позиції «За запитом» відображаються після позицій із ціною.",
    "en": "Search by name. When sorting by price, on-request items follow priced items.",
    "ru": "Поиск по названию. При сортировке позиции «По запросу» отображаются после позиций с указанной ценой."
  },
  "search": {
    "uk": "Пошук",
    "en": "Search",
    "ru": "Поиск"
  },
  "categories": {
    "uk": "Категорії",
    "en": "Categories",
    "ru": "Категории"
  },
  "all_categories": {
    "uk": "Усі",
    "en": "All",
    "ru": "Все"
  },
  "sort": {
    "uk": "Сортування",
    "en": "Sort by",
    "ru": "Сортировка"
  },
  "sort_default": {
    "uk": "За замовчуванням",
    "en": "Default",
    "ru": "По умолчанию"
  },
  "sort_low": {
    "uk": "Ціна: від дешевших",
    "en": "Price: low to high",
    "ru": "Цена: по возрастанию"
  },
  "sort_high": {
    "uk": "Ціна: від дорожчих",
    "en": "Price: high to low",
    "ru": "Цена: по убыванию"
  },
  "quote": {
    "uk": "За запитом",
    "en": "On request",
    "ru": "По запросу"
  },
  "details_future": {
    "uk": "Детальна сторінка — згодом",
    "en": "Details page coming later",
    "ru": "Подробная страница — позже"
  },
  "empty_title": {
    "uk": "Нічого не знайдено",
    "en": "No results found",
    "ru": "Ничего не найдено"
  },
  "empty_text": {
    "uk": "Спробуйте змінити запит або скинути фільтри.",
    "en": "Try changing your search or resetting the filters.",
    "ru": "Попробуйте изменить запрос или сбросить фильтры."
  },
  "reset": {
    "uk": "Скинути фільтри",
    "en": "Reset filters",
    "ru": "Сбросить фильтры"
  },
  "catalog_web": {
    "uk": "Сайти та вебзастосунки",
    "en": "Websites and web applications",
    "ru": "Сайты и веб-приложения"
  },
  "catalog_commerce": {
    "uk": "Інтернет-магазини",
    "en": "Online stores",
    "ru": "Интернет-магазины"
  },
  "catalog_html": {
    "uk": "HTML з нуля",
    "en": "HTML from scratch",
    "ru": "HTML с нуля"
  },
  "catalog_css": {
    "uk": "CSS з нуля",
    "en": "CSS from scratch",
    "ru": "CSS с нуля"
  },
  "catalog_js": {
    "uk": "JavaScript з нуля",
    "en": "JavaScript from scratch",
    "ru": "JavaScript с нуля"
  },
  "catalog_html_desc": {
    "uk": "Вивчайте структуру вебсторінок на практиці та створюйте власні проєкти.",
    "en": "Learn web page structure through practice and build your own projects.",
    "ru": "Изучайте структуру веб-страниц на практике и создавайте собственные проекты."
  },
  "catalog_css_desc": {
    "uk": "Опановуйте стилі, макети та адаптивну верстку сучасних вебсайтів.",
    "en": "Master styling, layouts and responsive web design.",
    "ru": "Осваивайте стили, макеты и адаптивную вёрстку современных сайтов."
  },
  "catalog_js_desc": {
    "uk": "Вивчайте основи JavaScript, роботу з DOM і створюйте інтерактивні вебсторінки.",
    "en": "Learn JavaScript fundamentals, work with the DOM and create interactive web pages.",
    "ru": "Изучайте основы JavaScript, работу с DOM и создавайте интерактивные веб-страницы."
  },
  "catalog_html_alt": {
    "uk": "Інфографіка навчання HTML",
    "en": "HTML learning infographic",
    "ru": "Инфографика обучения HTML"
  },
  "catalog_css_alt": {
    "uk": "Інфографіка навчання CSS",
    "en": "CSS learning infographic",
    "ru": "Инфографика обучения CSS"
  },
  "catalog_js_alt": {
    "uk": "Інфографіка навчання JavaScript",
    "en": "JavaScript learning infographic",
    "ru": "Инфографика обучения JavaScript"
  },
  "catalog_illustration": {
    "uk": "Ілюстрації послуг — скриншоти портфоліо.",
    "en": "Service illustrations are portfolio screenshots.",
    "ru": "Иллюстрации услуг — скриншоты портфолио."
  },
  "catalog_open": {
    "uk": "Переглянути каталог",
    "en": "View catalogue",
    "ru": "Посмотреть каталог"
  },
  "catalog_card_open": {
    "uk": "Переглянути в каталозі",
    "en": "View in catalogue",
    "ru": "Посмотреть в каталоге"
  },
  "catalog_search_placeholder": {
    "uk": "Назва послуги або напряму",
    "en": "Service or learning track name",
    "ru": "Название услуги или направления"
  },
  "catalog_results": {
    "uk": "Знайдено: {count} із {total}",
    "en": "Results: {count} of {total}",
    "ru": "Найдено: {count} из {total}"
  }
};
const root = document.documentElement;
const menu = document.querySelector('.main-nav');
const toggle = document.querySelector('.menu-toggle');
const languageButtons = [...document.querySelectorAll('[data-lang]')];
const mobile = window.matchMedia('(max-width: 1199px)');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
}
function setLanguage(lang) {
  if (!['uk', 'en', 'ru'].includes(lang)) lang = 'uk';
  root.lang = lang;
  document.title = document.body.dataset.page === 'catalog' ? 'VG Web Developer — ' + translations.catalog_title[lang] : translations.title[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => { const value = translations[el.dataset.i18n]; if (value) el.textContent = value[lang]; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const value = translations[el.dataset.i18nAlt]; if (value) el.alt = value[lang]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { const value = translations[el.dataset.i18nAria]; if (value) el.setAttribute('aria-label', value[lang]); });
  languageButtons.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  try { localStorage.setItem('vg-language', lang); } catch (_) { /* Works without storage. */ }
}
let language = 'uk';
try { language = localStorage.getItem('vg-language') || 'uk'; } catch (_) { /* Local file storage can be blocked. */ }
setLanguage(language);
languageButtons.forEach(el => el.addEventListener('click', () => setLanguage(el.dataset.lang)));
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
mobile.addEventListener('change', () => setMenu(false));
const topButton = document.querySelector('.back-top');
function updateTop() { topButton.hidden = window.scrollY < 500; }
window.addEventListener('scroll', updateTop, { passive: true });
updateTop();


// Local catalogue data. null means a quote is required, not a zero price.
const catalogItems = [
  { id: 'web', category: 'services', price: null, titleKey: 'catalog_web' },
  { id: 'commerce', category: 'services', price: null, titleKey: 'catalog_commerce' },
  { id: 'ai', category: 'services', price: null, titleKey: 'ai_full' },
  { id: 'html', category: 'learning', price: 350, titleKey: 'catalog_html' },
  { id: 'css', category: 'learning', price: 350, titleKey: 'catalog_css' },
  { id: 'javascript', category: 'learning', price: 350, titleKey: 'catalog_js' }
];

// Keep the original HTML cards as a no-JavaScript fallback and reuse their nodes.
function getCatalogResults(items, query, category, sort, lang) {
  const normalize = value => value.normalize('NFC').toLocaleLowerCase(lang).trim();
  const term = normalize(query);
  const matches = items.filter(item =>
    (category === 'all' || item.category === category) &&
    normalize(translations[item.titleKey][lang]).includes(term)
  );
  if (sort === 'price-asc' || sort === 'price-desc') {
    const direction = sort === 'price-asc' ? 1 : -1;
    matches.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return direction * (a.price - b.price);
    });
  }
  return matches;
}

function initCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return; // The homepage is unaffected.
  const search = document.getElementById('catalog-search');
  const sort = document.getElementById('catalog-sort');
  const filters = [...document.querySelectorAll('[data-catalog-category]')];
  const fieldset = document.querySelector('.catalog-filters');
  const count = document.getElementById('catalog-results');
  const empty = document.querySelector('.catalog-empty');
  const resetButtons = [document.getElementById('catalog-reset'), document.getElementById('catalog-empty-reset')];
  const cards = new Map(catalogItems.map(item => [item.id, document.getElementById(item.id)]));
  let category = 'all';
  function render() {
    const lang = root.lang;
    const matches = getCatalogResults(catalogItems, search.value, category, sort.value, lang);
    const visible = new Set(matches.map(item => item.id));
    catalogItems.forEach(item => { cards.get(item.id).hidden = !visible.has(item.id); });
    // Moving existing nodes preserves content and image assets. Stable order on price ties.
    matches.forEach(item => grid.append(cards.get(item.id)));
    grid.hidden = matches.length === 0;
    empty.hidden = matches.length !== 0;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.catalogCategory === category)));
    count.textContent = translations.catalog_results[lang].replace('{count}', matches.length).replace('{total}', catalogItems.length);
    search.placeholder = translations.catalog_search_placeholder[lang];
  }
  function reset() {
    search.value = '';
    sort.value = 'default';
    category = 'all';
    render();
    search.focus();
  }
  search.disabled = false;
  sort.disabled = false;
  fieldset.disabled = false;
  resetButtons.forEach(button => { button.disabled = false; button.addEventListener('click', reset); });
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  filters.forEach(button => button.addEventListener('click', () => { category = button.dataset.catalogCategory; render(); }));
  // Existing language handlers update the translated titles first.
  languageButtons.forEach(button => button.addEventListener('click', render));
  render();
}
initCatalog();
