# VG Web Developer

Персональний сайт Віталія Галати. Українська версія відкривається з головної сторінки. Англійська та російська доступні за шляхами /en/ і /ru/.

## Локальний запуск

У корені репозиторію запустіть `node build.mjs` та відкрийте [public/index.html](public/index.html) у браузері. Також можна запустити `python3 -m http.server --directory public 8000` і відкрити http://localhost:8000/. Складання використовує лише стандартні модулі Node.js.

## Оновлення сайту

- [content/pages.mjs](content/pages.mjs) містить тексти трьома мовами.
- [content/courses](content/courses/) містить описи курсів, характеристики, етапи, FAQ й умови трьома мовами. Ілюстрації з каталогу розміщено в [public/assets/courses](public/assets/courses/).
- [content/projects.mjs](content/projects.mjs) містить проєкти, описи і технології.
- [content/settings.mjs](content/settings.mjs) містить налаштування публічних контактів та посилань на кейси. Для Email використовуйте адресу у форматі `mailto:`, для форми прямого надсилання вкажіть HTTPS-адресу приймання POST-запитів у `formAction`.
- Загальні стилі й поведінка інтерфейсу містяться в [public/assets](public/assets/).

Після змін у текстах повторно запустіть `node build.mjs`. Згенеровані HTML-файли відтворюються під час публікації.

## GitHub Pages

У налаштуваннях репозиторію відкрийте **Pages**, а в полі **Source** виберіть **GitHub Actions**. Робочий процес [Publish website](.github/workflows/pages.yml) збирає сторінки та публікує папку **public** після оновлення гілки **master**. Перший запуск також доступний вручну у вкладці **Actions**. [Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
