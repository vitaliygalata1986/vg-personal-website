# VG Web Developer

Персональний сайт Віталія Галати. Українська версія відкривається з головної сторінки. Англійська та російська доступні за шляхами /en/ і /ru/.

## Локальний запуск

У корені репозиторію запустіть `node build.mjs` та відкрийте [public/index.html](public/index.html) у браузері. Також можна запустити `python3 -m http.server --directory public 8000` і відкрити http://localhost:8000/. Складання використовує лише стандартні модулі Node.js.

## Пошук

Після збирання обидві сторінки працюють і при відкритті локальних HTML-файлів.

- [Проєкти](public/projects/index.html#project-list) можна шукати за назвою, коротким описом, технологіями та типом. Запит `React Vite` покаже роботи з обома технологіями. Якщо фільтр приховав усі збіги, кнопка «Показати всі збіги» збереже текст запиту й зніме фільтр.
- [Навчання](public/learn/index.html#learning-tracks) підтримує пошук за напрямом, темою програми та рівнем підготовки. Наприклад, `Flexbox` відкриє CSS. Рекомендовану підготовку для фільтра вказано в [content/courses.mjs](content/courses.mjs).

Скрипт [search.js](public/assets/search.js) використовує дані, які [build.mjs](build.mjs) додає до карток і посилань під час збирання. Запити до сервера для пошуку не потрібні.

## Оновлення сайту

- [content/pages.mjs](content/pages.mjs) містить тексти трьома мовами.
- [content/courses](content/courses/) містить описи курсів, характеристики, етапи, FAQ й умови трьома мовами. Ілюстрації з каталогу розміщено в [public/assets/courses](public/assets/courses/).
- [content/projects.mjs](content/projects.mjs) містить проєкти, описи і технології.
- [content/settings.mjs](content/settings.mjs) містить налаштування публічних контактів та посилань на кейси. Для Email використовуйте адресу у форматі `mailto:`, для форми прямого надсилання вкажіть HTTPS-адресу приймання POST-запитів у `formAction`.
- Загальні стилі й поведінка інтерфейсу містяться в [public/assets](public/assets/).
- [Локальна збірка Animate.css 4.1.1](public/assets/vendor/animate/animate.css) містить ефекти `fadeIn` і `fadeInUp` зі змінною відстанню підйому. [Ліцензія MIT](public/assets/vendor/animate/LICENSE). Блоки з’являються один раз під час прокручування. Якщо в системі ввімкнено зменшення руху, анімації вимикаються.

Після змін у текстах повторно запустіть `node build.mjs`. Згенеровані HTML-файли відтворюються під час публікації.

## GitHub Pages

Для публікації запустіть `node build.mjs --web`. У цій збірці посилання на сторінки закінчуються на `/`. Звичайна збірка `node build.mjs` зберігає `index.html` у посиланнях для перегляду з диска.

Обидві збірки формують `public/sitemap.xml`, канонічні адреси й посилання на переклади для всіх сторінок. Якщо сайт переїде на інший домен або в іншу папку, оновіть `siteUrl` у `build.mjs`, зберігши кінцевий слеш.

У налаштуваннях репозиторію відкрийте **Pages**, а в полі **Source** виберіть **GitHub Actions**. Робочий процес [Publish website](.github/workflows/pages.yml) збирає сторінки та публікує папку **public** після оновлення гілки **master**. Перший запуск також доступний вручну у вкладці **Actions**. [Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
