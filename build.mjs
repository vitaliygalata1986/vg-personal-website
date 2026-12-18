import { mkdir, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { courses, courseUi, lessonPrice } from './content/courses.mjs';
import { languages, technologies, years } from './content/pages.mjs';
import { otherWorkPreviews, projects } from './content/projects.mjs';
import { settings } from './content/settings.mjs';

const output = new URL('./public/', import.meta.url);
const siteUrl = 'https://vitaliygalata1986.github.io/vg-personal-website/';
const web = process.argv.includes('--web');
const locales = { uk: 'UA', en: 'EN', ru: 'RU' };
const topics = ['project', 'collaboration', 'hiring', 'lessons', 'consultation', 'other'];
const pages = ['home', 'projects', 'services', 'learn', 'contact'];
const routes = {
  home: '',
  projects: 'projects',
  services: 'services',
  learn: 'learn',
  contact: 'contact',
};

function escape(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
}

function fileFor(language, route) {
  return posix.join(language === 'uk' ? '' : language, route, 'index.html');
}

function pageUrl(file) {
  return new URL(posix.dirname(file) + '/', siteUrl).href;
}

function safeLink(value, protocols) {
  if (!value) return '';
  const { protocol } = new URL(value);
  if (!protocols.includes(protocol))
    throw new Error('Unsupported link protocol: ' + protocol);
  return escape(value);
}

const contacts = Object.entries(settings.contacts).filter(([, value]) => value);
const messengerNumber = settings.messengerPhone.replaceAll(' ', '');
const messengers = messengerNumber
  ? [
      ['Telegram', `https://t.me/${messengerNumber}`, 'telegram.svg'],
      [
        'Viber',
        `viber://chat?number=${encodeURIComponent(messengerNumber)}`,
        'viber.svg',
      ],
    ]
  : [];
const callNumber = settings.kyivstarPhone.replaceAll(' ', '');
const formAction = safeLink(settings.formAction, ['https:']);
const contactUrl = (channel, value) =>
  safeLink(
    value,
    channel === 'Email'
      ? ['mailto:']
      : channel === 'Viber'
        ? ['https:', 'viber:']
        : ['https:'],
  );

function arrow(mark = '↗') {
  return `<span aria-hidden="true">${mark}</span>`;
}

function button(href, label, style = 'primary', mark = '↗') {
  return `<a class="button button--${style}" href="${href}">${escape(label)} ${arrow(mark)}</a>`;
}

function chips(items) {
  return `<ul class="chips">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`;
}

function projectTechnologies(items, tr) {
  if (!items?.length) return '';
  return `<dl class="project-tech">
    <dt>${escape(tr.projectTech)}</dt>
    <dd>${chips(items)}</dd>
  </dl>`;
}

function contactLinks({ tr, asset }, detailed = false) {
  const links = (entries) =>
    entries
      .map(([channel, value, icon]) => {
        const mark = icon
          ? `<img src="${asset(icon)}" width="22" height="22" alt="">`
          : '';
        return `<li><a href="${contactUrl(channel, value)}">${mark}${escape(channel)}${icon ? '' : arrow()}</a></li>`;
      })
      .join('');
  const chat = links(messengers);
  const phone = callNumber
    ? `<a href="${safeLink('tel:' + callNumber, ['tel:'])}"><span>${escape(settings.kyivstarPhone)}</span></a>`
    : '';
  const extra = links(contacts);
  if (!chat && !phone && !extra) return '';
  if (!detailed) {
    return `<ul class="contact-links">${chat}${phone ? `<li>${phone}</li>` : ''}${extra}</ul>`;
  }
  return `<div class="direct-contacts">
    ${
      chat
        ? `<section>
      <h2>${escape(tr.messageMe)}</h2>
      <p>${escape(settings.messengerPhone)}</p>
      <ul class="contact-links">${chat}</ul>
    </section>`
        : ''
    }
    ${phone ? `<section><h2>${escape(tr.callMe)}</h2><ul class="contact-links"><li>${phone}</li></ul></section>` : ''}
    ${extra ? `<ul class="contact-links">${extra}</ul>` : ''}
  </div>`;
}

function projectLinks(project, tr) {
  const links = project.links ?? settings.projectLinks[project.id];
  if (!links) return '';
  return `<ul class="project-links">${Object.entries(links)
    .map(([key, href]) => {
      const label = tr.projectLabels[key] ?? key;
      const url = safeLink(
        href,
        project.links ? ['https:', 'http:'] : ['https:'],
      );
      return `<li><a href="${url}" aria-label="${escape(label + ' · ' + project.name)}">${escape(label)}</a></li>`;
    })
    .join('')}</ul>`;
}

function projectCard(project, ctx) {
  const { lang, link, asset, tr, page } = ctx;
  const href = project.id
    ? link('projects/' + project.id)
    : safeLink(project.links.website, ['https:', 'http:']);
  const summary = project.summary ?? project[lang][0];
  const search =
    page === 'projects'
      ? ` data-search-text="${escape([project.name, summary, ...(project.tech ?? []), tr[project.category]].join(' '))}"`
      : '';
  return `<article class="project-card"${search}>
    <img class="project-preview" src="${asset('screen/' + project.screenshot)}" alt="" loading="lazy" decoding="async">
    <div class="project-card__body">
      <h3><a href="${href}">${escape(project.name)}</a></h3>
      <p>${escape(summary)}</p>
      ${projectTechnologies(project.tech, tr)}
      ${projectLinks(project, tr)}
    </div>
  </article>`;
}

function projectGrid(items, ctx) {
  return `<div class="project-grid">${items.map((item) => projectCard(item, ctx)).join('')}</div>`;
}

function projectSlider(ctx) {
  const { tr, link } = ctx;
  const { previous, next, pause, play } = tr.slider;
  const slides = [...projects];
  const otherLinks = new Map(settings.otherWork.map(([name, ...urls]) => [name, urls]));
  for (const [name, preview] of Object.entries(otherWorkPreviews)) {
    const [href, gallery] = otherLinks.get(name);
    const links = { website: href };
    if (gallery) links[tr.gallery] = gallery;
    slides.push({
      name,
      links,
      screenshot: preview.screenshot,
      summary: preview[ctx.lang],
    });
  }
  return `<section class="section section--tinted project-slider" aria-labelledby="selected-projects">
    <div class="wrap project-wrap">
      <div class="section-heading">
        <h2 id="selected-projects">${escape(tr.selected)}</h2>
        <div class="slider-actions">
          <div class="slider-controls" hidden>
            <span class="slider-count"><strong data-range></strong> ${escape(tr.slider.of)} ${slides.length}</span>
            <button type="button" data-step="-1" aria-label="${escape(previous)}">${arrow('←')}</button>
            <button type="button" data-pause="${escape(pause)}" data-play="${escape(play)}" aria-label="${escape(pause)}"></button>
            <button type="button" data-step="1" aria-label="${escape(next)}">${arrow('→')}</button>
          </div>
          ${button(link('projects'), tr.more, 'secondary', '→')}
        </div>
      </div>
      ${projectGrid(slides, ctx)}
    </div>
  </section>`;
}

function sectionHeading(title, action = '') {
  return `<div class="section-heading"><h2>${escape(title)}</h2>${action}</div>`;
}

function pageIntro(title, description, extra = '') {
  return `<header class="page-intro"><h1>${escape(title)}</h1><p>${escape(description)}</p>${extra}</header>`;
}

function contactCta(ctx, topic = 'project') {
  const { tr, link } = ctx;
  const labels = {
    project: tr.talk,
    lessons: tr.study,
    consultation: tr.consultation.action,
  };
  return button(link('contact') + '?topic=' + topic + '#form', labels[topic]);
}

function consultation(ctx) {
  const { question, title, description, terms } = ctx.tr.consultation;
  const showTerms = ctx.page === 'services';
  return `<section class="consultation" aria-labelledby="consultation-title">
    <div>
      <h2 id="consultation-title">${escape(showTerms ? title : question)}</h2>
      <p>${escape(description)}</p>
      ${showTerms ? `<p>${escape(terms)}</p>` : ''}
    </div>
    ${contactCta(ctx, 'consultation')}
  </section>`;
}

function timeline(tr) {
  const dates = [...years, tr.now];
  return `<ol class="timeline">${tr.milestones
    .map(
      (entry, i) =>
        `<li><strong>${escape(dates[i])}</strong><span>${escape(entry)}</span></li>`,
    )
    .join('')}</ol>`;
}

function stack(tr, action = '') {
  return `<section class="section section--tinted">
    <div class="wrap">
      ${sectionHeading(tr.stack)}
      <div class="stack-grid">${Object.entries(technologies)
        .map(
          ([group, items]) =>
            `<div><h3>${escape(group)}</h3>${chips(items)}</div>`,
        )
        .join('')}</div>
      ${action}
    </div>
  </section>`;
}

function home(ctx) {
  const { tr, link, asset } = ctx;
  const { hero } = tr;
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="hero__role"><strong>${escape(tr.name)}</strong> <span lang="en">${escape(tr.role)}</span></p>
        <h1 id="hero-title">${escape(hero.title)}</h1>
        <p class="hero__intro">${escape(hero.lead)}</p>
        <div class="actions">
          ${contactCta(ctx)}
          <a class="button button--secondary" href="${link('learn')}#learning-tracks">${escape(hero.choose)}</a>
        </div>
        <p class="hero__price">
          <strong>
            <svg aria-hidden="true" viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
              <rect x="6" y="10" width="36" height="32" rx="4"/>
              <path d="M15 5v10M33 5v10M6 21h36"/>
            </svg>
            ${escape(hero.price(lessonPrice))}
          </strong>
          <span>
            ${escape(hero.priceLabel)}
            <a href="${link('contact')}?topic=lessons#form" aria-label="${escape(tr.study)}">${escape(hero.book)}</a>
          </span>
        </p>
      </div>
      <div class="hero__portrait">
        <img src="${asset(settings.avatar || 'workspace.webp')}" width="768" height="960"
          alt="${escape(settings.avatar ? tr.photoAlt : tr.workspaceAlt)}" fetchpriority="high">
      </div>
    </div>
  </section>

  <div class="section--tinted metrics-band">
    <dl class="wrap metrics">
      <div><dt>${escape(tr.since)}</dt><dd>2017</dd></div>
      <div><dt>${escape(tr.count)}</dt><dd>${projects.length + settings.otherWork.length}</dd></div>
      <div><dt>${escape(tr.trackCount)}</dt><dd>${courses.length}</dd></div>
      <div><dt>${escape(tr.onlineLessons)}</dt><dd><a href="${link('learn')}">1:1 ${arrow()}</a></dd></div>
    </dl>
  </div>

  ${projectSlider(ctx)}

  <section class="section" id="about">
    <div class="wrap about-grid">
      <div class="about-copy">
        <h2>${escape(tr.about)}</h2>
        <p>${escape(tr.biography)}</p><p>${escape(tr.philosophy)}</p>
      </div>
      <div>
        <h2>${escape(tr.journey)}</h2>
        ${timeline(tr)}
      </div>
    </div>
  </section>

  ${stack(tr)}

  <div class="wrap">${consultation(ctx)}</div>

  <section class="section">
    <div class="wrap feature-callout">
      <img src="${asset('workspace.webp')}" alt="" width="560" height="700" loading="lazy"
        srcset="${asset('workspace.webp')} 560w, ${asset('workspace-large.webp')} 1122w"
        sizes="(max-width: 690px) calc(100vw - 30px), (max-width: 1100px) 40vw, (min-width: 1920px) 651px, 35vw">
      <div>
        <h2>${escape(tr.learnSlogan)}</h2>
        <p>${escape(tr.learnIntro)}</p>
        <p>${escape(tr.learnPractice)}</p>
        ${button(link('learn'), tr.learn, 'primary', '→')}
      </div>
    </div>
  </section>`;
}

function searchPanel({ tr, page }, categories, example) {
  const ui = tr.search;
  const categoryLabel = page === 'learn' ? tr.courseLevel : ui.category;
  return `<form class="search-panel" role="search" data-search="${page}" hidden>
    <div class="search-tools">
      <label class="search-field">
        ${escape(ui[page])}
        <input type="search" name="query" placeholder="${escape(example)}" autocomplete="off">
      </label>
      <fieldset>
        <legend>${escape(categoryLabel)}</legend>
        <div class="project-filters" data-filters>
          ${['all', ...categories]
            .map(
              (key) =>
                `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${escape(tr[key] ?? ui[key])}</button>`,
            )
            .join('')}
        </div>
      </fieldset>
    </div>
    <div class="search-meta" hidden>
      <p role="status" aria-atomic="true" data-results="${escape(ui.results)}"></p>
      <button type="reset">${arrow('↺')} ${escape(ui.reset)}</button>
    </div>
    <div class="search-empty" hidden>
      <strong>${escape(ui.empty)}</strong>
      <p data-hint="${escape(ui.hint)}" data-filter-hint="${escape(ui.filterHint)}"></p>
      <button type="button" class="button button--secondary" data-show-all hidden>${escape(ui.showAll)} <span></span></button>
    </div>
  </form>`;
}

function portfolio(ctx) {
  const { tr, asset } = ctx;
  const commercial = projects.filter(
    (project) => project.category === 'commercial',
  );
  const personal = projects.filter(
    (project) => project.category === 'personal',
  );
  return `<div class="wrap feature-callout projects-intro">
    ${pageIntro(
      tr.projects,
      tr.projectIntro
        .replace('. ', '.\n')
        .replace(/\.(?= На сторінці| Project pages| На странице)/, '.\n'),
      `
      ${button('#project-list', tr.work, 'primary', '↓')}`,
    )}
    <img src="${asset('projects.webp')}" alt="" width="1122" height="1402" fetchpriority="high">
  </div>
  <div class="section section--tinted">
    <div class="wrap project-wrap" id="project-list">
      ${searchPanel(ctx, ['personal', 'commercial'], 'WordPress, React, PHP, CSS, JavaScript')}
      <div id="projects">
        <section data-category="personal">
          <h2>${escape(tr.personalTitle)}</h2>
          ${projectGrid(personal, ctx)}
        </section>
        <section data-category="commercial">
          <h2>${escape(tr.commercialTitle)}</h2>
          ${projectGrid(commercial, ctx)}
          <details class="other-work">
            <summary>${escape(tr.otherWork)} (<span>${settings.otherWork.length}</span>)</summary>
            <ul>${settings.otherWork
              .map(([name, href, gallery]) => {
                const extra = gallery
                  ? ` · <a href="${safeLink(gallery, ['https:'])}" aria-label="${escape(name + ' · ' + tr.gallery)}">${escape(tr.gallery)}</a>`
                  : '';
                const text = [
                  name,
                  otherWorkPreviews[name]?.[ctx.lang],
                  tr.commercial,
                ].join(' ');
                return `<li data-search-text="${escape(text)}"><a href="${safeLink(href, ['https:', 'http:'])}">${escape(name)}</a>${extra}</li>`;
              })
              .join('')}</ul>
          </details>
        </section>
      </div>
    </div>
  </div>`;
}

function caseScreenshot({ name, screenshot }, { asset, tr }) {
  const src = asset('screen/' + screenshot);
  return `<a class="case-screenshot" href="${src}" data-screenshot="${escape(name)}">
    <img class="project-preview" src="${src}" alt="${escape(tr.openScreenshot + ' ' + name)}">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6"/>
    </svg>
  </a>`;
}

function projectPage(project, ctx) {
  const { tr, lang, link } = ctx;
  const words = project[lang];
  return `<div class="section--tinted">
    <div class="wrap case-page">
      <a class="back-link" href="${link('projects')}">${arrow('←')} ${escape(tr.back)}</a>
      ${pageIntro(project.name, project.pageIntro?.[lang] ?? words[0], projectTechnologies(project.tech, tr))}
    </div>
  </div>
  <div class="section case-content">
    <div class="wrap case-page">
      ${caseScreenshot(project, ctx)}
      <section class="case-copy">
        <h2>${escape(tr.result)}</h2><p>${escape(words[1]).replaceAll('\n\n', '</p><p>')}</p>
        ${(project.pages ?? []).map((page) => `<h3>${escape(page.name)}</h3>${caseScreenshot(page, ctx)}`).join('')}
        ${projectLinks(project, tr)}
      </section>
    </div>
  </div>
  <dialog class="screenshot-viewer">
    <button class="screenshot-viewer__close" type="button" aria-label="${escape(tr.closeScreenshot)}" autofocus>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M5 5l14 14M19 5 5 19"/>
      </svg>
    </button>
    <div class="screenshot-viewer__canvas">
      <button class="screenshot-viewer__zoom" type="button" aria-label="${escape(tr.zoomScreenshot)}" aria-pressed="false"></button>
    </div>
  </dialog>`;
}

function services(ctx) {
  const { tr, link, asset } = ctx;
  const icons = [
    '<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18"/>',
    `<path d="M2 3h2.5l2.7 12a2 2 0 0 0 2 1.5H19M5.5 7H22l-2.3 7H7"/>
     <circle cx="9" cy="20.5" r="1.5"/><circle cx="18" cy="20.5" r="1.5"/>`,
    `<path d="M10 6c1 5.5 2.5 7 8 8-5.5 1-7 2.5-8 8-1-5.5-2.5-7-8-8 5.5-1 7-2.5 8-8Z"/>
     <path d="M18 2q.6 3.4 4 4-3.4.6-4 4-.6-3.4-4-4 3.4-.6 4-4Z"/>`,
  ];
  return `<div class="wrap feature-callout page-feature service-intro">
      ${pageIntro(tr.services, tr.servicesIntro, contactCta(ctx))}
      <img src="${asset('study_2.webp')}" alt="" width="1672" height="941" fetchpriority="high">
  </div>
  <div class="section">
    <div class="wrap offer-grid">${tr.offers
      .map(
        ([name, description], i) => `<section>
      <svg class="offer-grid__symbol" aria-hidden="true" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${icons[i]}
      </svg>
      <h2>${escape(name)}</h2><p>${escape(description)}</p>
    </section>`,
      )
      .join('')}
      ${consultation(ctx)}
    </div>
  </div>
  ${stack(tr, button(link('projects'), tr.work, 'secondary'))}`;
}

function courseList(items, tag = 'ul') {
  return `<${tag} class="course-list">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</${tag}>`;
}

function courseFacts(rows) {
  return `<dl class="course-facts">${rows
    .map(
      ([label, value]) =>
        `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`,
    )
    .join('')}</dl>`;
}

function courseGallery(course, { lang, asset }, ui) {
  const media = course.uk.images;
  return `<section class="course-gallery" data-gallery aria-label="${escape(course.name + ' · ' + ui.gallery)}">
    <div class="course-gallery__slides" aria-live="polite">${media
      .map((item, index) => {
        const alt =
          lang === 'uk'
            ? item.alt
            : index === 2
              ? course[lang].resultImage
              : course.name + ' · ' + ui.slides[index];
        const src = asset('courses/' + item.name);
        return `<figure>
      <a href="${src}"><img src="${src}" alt="${escape(alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"></a>
      <figcaption>${escape(ui.slides[index])}</figcaption>
    </figure>`;
      })
      .join('')}</div>
    <div class="course-gallery__controls" hidden>
      <button type="button" data-gallery-move="-1" aria-label="${escape(ui.previous)}">‹</button>
      ${media
        .map(
          (
            item,
            index,
          ) => `<button type="button" class="course-gallery__thumbnail"
        data-gallery-index="${index}" aria-pressed="false" aria-label="${escape(ui.slides[index])}">
        <img src="${asset('courses/' + item.name)}" alt="" width="58" height="58" loading="lazy" decoding="async">
      </button>`,
        )
        .join('')}
      <button type="button" data-gallery-move="1" aria-label="${escape(ui.next)}">›</button>
    </div>
  </section>`;
}

function courseDetails(course, ctx, ui) {
  const { lang, tr } = ctx;
  const { id } = course;
  const { desc, benefits, tips, level, scope, practice, outcome, steps, faq } =
    course[lang];
  const extraExpenses = [ui.expenses, ui.extras[id] ?? ui.extras.default];
  const contents = {
    description: `${desc.map((text) => `<p>${escape(text)}</p>`).join('')}
      <h5>${escape(ui.benefits)}</h5>${courseList(benefits)}
      <h5>${escape(ui.tips)}</h5>${courseList(tips)}`,
    specs: courseFacts([
      [ui.scope, scope],
      [tr.courseLevel, level],
      [ui.practice, practice],
      [ui.outcome, outcome],
      ...ui.commonSpecs,
      extraExpenses,
    ]),
    steps: `<p>${escape(tr.courseOutline)}</p>
      ${courseList(steps, 'ol')}<h5>${escape(ui.outcome)}</h5><p>${escape(outcome)}</p>`,
    faq: `<div class="course-faq">${faq
      .map(
        ([question, answer]) =>
          `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`,
      )
      .join('')}</div>`,
    terms: courseFacts([
      ...ui.terms.slice(0, -1),
      extraExpenses,
      ui.terms.at(-1),
    ]),
  };
  return `<div class="course-details" data-course-details>
    <div class="course-tabs" role="tablist" aria-label="${escape(ui.details)}" hidden>
      ${Object.entries(ui.tabs)
        .map(
          ([key, label]) =>
            `<button type="button" role="tab" id="${id}-tab-${key}" aria-controls="${id}-${key}" aria-selected="false">${escape(label)}</button>`,
        )
        .join('')}
    </div>
    ${Object.entries(ui.tabs)
      .map(
        ([
          key,
          label,
        ]) => `<section class="course-tab-content" id="${id}-${key}">
      <h4>${escape(label)}</h4>${contents[key]}
    </section>`,
      )
      .join('')}
  </div>`;
}

function courseCard(course, ctx) {
  const { lang, tr } = ctx;
  const ui = courseUi[lang];
  const { id } = course;
  const { title, summary, outcome } = course[lang];
  return `<article class="course" id="${id}" aria-labelledby="course-${id}-title" tabindex="-1">
    ${courseGallery(course, ctx, ui)}
    <div class="course__info">
      <header class="course__summary">
        <h3 id="course-${id}-title">${escape(title)}</h3>
        <p>${escape(summary)}</p>
        <dl class="course-goal"><dt>${escape(tr.coursePractice)}</dt><dd>${escape(outcome)}</dd></dl>
        <div class="course-price">
          <div><strong>${escape(ui.price)}</strong><p>${escape(ui.trial)}</p></div>
          ${contactCta(ctx, 'lessons')}
        </div>
      </header>
      ${courseDetails(course, ctx, ui)}
    </div>
  </article>`;
}

function lessons(ctx) {
  const { lang, tr, asset } = ctx;
  const lessonActions = `<div class="actions">
    ${contactCta(ctx, 'lessons')}
    ${button('#learning-tracks', tr.viewCourses, 'secondary', '↓')}
  </div>`;
  return `<div class="wrap feature-callout page-feature lesson-hero">
      ${pageIntro(tr.learnTitle, tr.learnIntro, lessonActions)}
      <img src="${asset('study.webp')}" alt="${escape(tr.workspaceAlt)}" width="1122" height="1402">
  </div>
  <section class="section learning-tracks" id="learning-tracks" data-courses>
    <div class="wrap">
      ${sectionHeading(tr.directions)}
      <p class="course-outline">${escape(tr.courseOutline)}</p>
      ${searchPanel(ctx, ['beginner', 'basic'], 'Flexbox, React, PHP')}
      <nav class="course-nav" aria-label="${escape(tr.directions)}">
        ${courses
          .map((course) => {
            const { title, scope, level, steps, practice } = course[lang];
            const topics = [
              title,
              scope,
              ...steps,
              practice,
              level,
              tr.search[course.preparation],
            ];
            return `<a href="#${course.id}" data-category="${course.preparation}" data-search-text="${escape(topics.join(' '))}">${escape(course.name)}</a>`;
          })
          .join('')}
      </nav>
      <div class="course-panels">${courses.map((course) => courseCard(course, ctx)).join('')}</div>
      ${contactCta(ctx, 'lessons')}
    </div>
  </section>`;
}

function contact(ctx) {
  const { tr } = ctx;
  const directContacts = contactLinks(ctx, true);
  const email = contactUrl('Email', settings.contacts.Email);
  const draft = !formAction;
  const live = Boolean(
    formAction && settings.turnstileSiteKey && settings.formOrigin,
  );
  const liveMessages = [
    'formLocal',
    'formLoading',
    'formVerify',
    'formVerifyError',
    'formExpired',
    'formSending',
    'formSuccess',
    'formError',
    'formInvalid',
  ];
  const liveAttributes = live
    ? `data-live data-sitekey="${escape(settings.turnstileSiteKey)}"
        data-origin="${escape(settings.formOrigin)}" ${liveMessages
          .map(
            (key) =>
              `data-${key.replace(/[A-Z]/g, (char) => '-' + char.toLowerCase())}="${escape(tr[key])}"`,
          )
          .join(' ')}`
    : '';
  return `<div class="wrap contact-grid page-end">
    <div>
      ${pageIntro(tr.contactTitle, tr.contactIntro)}
      ${directContacts || `<p class="note">${escape(live ? tr.unpublishedLive : tr.unpublished)}</p>`}
    </div>
    <section class="contact-panel" id="form">
      <h2>${escape(live ? tr.formTitleLive : tr.formTitle)}</h2>
      <form method="post" ${
        formAction
          ? `action="${formAction}" ${liveAttributes}`
          : `data-draft data-email="${email}"
        data-copied="${escape(tr.copied)}" data-fallback="${escape(tr.copyFallback)}"`
      }>
        <fieldset ${draft || live ? 'disabled' : ''}>
          <div class="form-row">
            <label>${escape(tr.nameField)}<input name="name" autocomplete="name" maxlength="${live ? 100 : 120}" required></label>
            <label>${escape(tr.emailField)}<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
          </div>
          <label>${escape(tr.topic)}<select name="topic">
            ${tr.topics.map((label, i) => `<option value="${topics[i]}">${escape(label)}</option>`).join('')}
          </select></label>
          <label>${escape(tr.subjectField)}<input name="subject" maxlength="160" required></label>
          <label>${escape(tr.messageField)}<textarea name="message" rows="5" maxlength="2400" required></textarea></label>
          ${
            live
              ? `<div hidden aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>
          <p class="note contact-privacy">${escape(tr.formPrivacy)}</p>
          <div data-turnstile></div>
          <p class="form-status" data-verification-status role="status"></p>`
              : ''
          }
          <button class="button button--primary" type="submit"${live ? ' disabled' : ''}>
            ${escape(formAction ? tr.send : email ? tr.email : tr.copy)} ${arrow()}
          </button>
        </fieldset>
        <p class="form-status" data-submit-status role="status"></p>
        ${live ? `<noscript><p class="note">${escape(tr.formJsRequired)}</p></noscript>` : ''}
        ${draft ? `<label hidden data-draft-output>${escape(tr.draft)}<textarea rows="6" readonly></textarea></label>` : ''}
      </form>
    </section>
  </div>`;
}

function render({ lang, route, page, title, description, content }) {
  const tr = languages[lang];
  const current = fileFor(lang, route);
  const relative = (target) => posix.relative(posix.dirname(current), target);
  const link = (target, language = lang) => {
    const file = fileFor(language, target);
    return web ? (relative(posix.dirname(file)) || '.') + '/' : relative(file);
  };
  const asset = (target) => relative('assets/' + target);
  const ctx = { lang, tr, link, asset, page };
  const searchable = ['projects', 'learn'].includes(route);
  const nav = pages
    .map(
      (name) =>
        `<a href="${link(routes[name])}"${
          page === name
            ? route === routes[name]
              ? ' aria-current="page"'
              : ' aria-current="true"'
            : ''
        }>${escape(tr[name])}</a>`,
    )
    .join('');
  const alternates = Object.keys(locales)
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${escape(pageUrl(fileFor(code, route)))}">`)
    .join('\n  ');
  const translations = Object.entries(locales)
    .map(
      ([code, label]) =>
        `<a href="${link(route, code)}" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="page"' : ''}>${label}</a>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#2756ed">
  <meta name="description" content="${escape(description)}">
  ${current === 'index.html' ? '<meta name="google-site-verification" content="bzExzOi6QUW83yI22ySm3zzy53Nx6hJ55JdkxjOCPBw">' : ''}
  <title>${escape(title)} | VG Web Developer</title>
  <link rel="canonical" href="${escape(pageUrl(current))}">
  ${alternates}
  <link rel="icon" href="${asset('icon.png')}" type="image/png">
  <link rel="stylesheet" href="${asset('fonts/fonts.css')}">
  <link rel="stylesheet" href="${asset('vendor/animate/animate.css')}">
  <link rel="stylesheet" href="${asset('style.css')}">
  ${searchable ? `<link rel="stylesheet" href="${asset('search.css')}">` : ''}
  ${page === 'learn' ? `<link rel="stylesheet" href="${asset('lessons.css')}">` : ''}
  <script src="${asset('site.js')}" defer></script>
  ${searchable ? `<script src="${asset('search.js')}" defer></script>` : ''}
  ${page === 'learn' ? `<script src="${asset('lessons.js')}" defer></script>` : ''}
</head>
<body>
  <a class="skip-link" href="#main">${escape(tr.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${link('')}" aria-label="VG Web Developer">
        <img src="${asset('logo-blue.webp')}" alt="" width="146" height="77">
      </a>
      <button class="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">${escape(tr.menu)}</button>
      <nav class="primary-nav" id="primary-nav" aria-label="${escape(tr.navigation)}">${nav}</nav>
      <nav class="languages" aria-label="${escape(tr.locale)}">${translations}</nav>
    </div>
  </header>
  <main id="main" tabindex="-1">${content(ctx)}</main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div><strong>VG · ${escape(tr.name)}</strong><span lang="en">Code. Create. Innovate.</span></div>
      ${contactLinks(ctx)}
      <span class="footer-actions">
        <button class="back-to-top" type="button" aria-label="${escape(tr.backToTop)}" title="${escape(tr.backToTop)}" hidden>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20V4m-7 7 7-7 7 7"/>
          </svg>
        </button>
        <a class="text-link" href="${link('contact')}">${escape(tr.contact)} ${arrow()}</a>
      </span>
    </div>
  </footer>
</body>
</html>
`;
}

const urls = [];
for (const [lang, tr] of Object.entries(languages)) {
  const definitions = [
    ['home', tr.seoTitles.home, tr.intro, home],
    ['projects', tr.seoTitles.projects, tr.projectIntro, portfolio],
    ['services', tr.seoTitles.services, tr.servicesIntro, services],
    ['learn', tr.learnTitle, tr.learnIntro, lessons],
    ['contact', tr.contact + ' — ' + tr.name, tr.contactIntro, contact],
    ...projects.map((project) => [
      'projects',
      project.seoTitle?.[lang] ? project.name + ' — ' + project.seoTitle[lang] : project.name,
      project[lang][0],
      (ctx) => projectPage(project, ctx),
      'projects/' + project.id,
    ]),
  ];
  for (const [
    page,
    title,
    description,
    content,
    route = routes[page],
  ] of definitions) {
    const target = fileFor(lang, route);
    urls.push(pageUrl(target));
    await mkdir(new URL(posix.dirname(target) + '/', output), {
      recursive: true,
    });
    await writeFile(
      new URL(target, output),
      render({ lang, route, page, title, description, content }),
    );
  }
}

await writeFile(
  new URL('sitemap.xml', output),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escape(url)}</loc></url>`).join('\n')}
</urlset>
`,
);
