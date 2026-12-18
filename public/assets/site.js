'use strict';

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
document.documentElement.dataset.enhanced = '';

// Set the offset before the browser follows a fragment link, then track header resizing.
function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}

updateHeaderHeight();
if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(header);

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (event.target !== menu && !navigation.contains(event.target)) closeMenu();
});

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  backToTop.hidden = false;
  backToTop.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('main').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  });
}

function setupScrollAnimations() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  // Fade the slider as a unit so its horizontal scroll and snap positions stay intact.
  const fade = '.hero__portrait, .project-slider .project-grid, .case-screenshot, .course-gallery, .contact-panel, .footer-inner';
  const rise = [
    '.hero__copy', '.metrics > div', '.section-heading', '.about-grid > div', '.feature-callout',
    '.stack-grid > div', '.stack-grid + .button', '.offer-grid > section',
    '.search-panel', '#projects h2', '#projects .project-card', '.other-work',
    '.case-page .page-intro', '.case-copy > :not(.case-screenshot)',
    '.course-nav', '.course__summary', '.course-details', '.course-panels + .button',
    '.contact-grid .page-intro', '.direct-contacts > section',
  ];
  const observer = new IntersectionObserver(entries => {
    const delays = new Map();
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (motion.matches || target.matches(':focus-within, :target')) continue;

      const group = target.parentElement;
      const delay = delays.get(group) ?? 0;
      delays.set(group, Math.min(delay + 65, 195));
      const effect = target.matches(fade) ? 'animate__fadeIn' : 'animate__fadeInUp';
      target.style.setProperty('--reveal-delay', delay + 'ms');
      target.classList.add('animate__animated', effect);
    }
  });

  // Remove the classes before a hidden project or course can be displayed again.
  function finish(event) {
    const block = event.target;
    if (!block.classList.contains('animate__animated')) return;
    block.classList.remove('animate__animated', 'animate__fadeIn', 'animate__fadeInUp');
    block.style.removeProperty('--reveal-delay');
  }
  document.addEventListener('animationend', finish);
  document.addEventListener('animationcancel', finish);
  document.querySelectorAll([fade, ...rise].join(', ')).forEach(block => observer.observe(block));
}

setupScrollAnimations();

const screenshotViewer = document.querySelector('.screenshot-viewer');
if (screenshotViewer?.showModal) setupScreenshotViewer(screenshotViewer);

function setupScreenshotViewer(viewer) {
  const canvas = viewer.querySelector('.screenshot-viewer__canvas');
  const zoom = viewer.querySelector('.screenshot-viewer__zoom');
  const image = new Image();
  image.alt = '';
  zoom.append(image);

  for (const link of document.querySelectorAll('.case-screenshot')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      link.focus({ preventScroll: true });
      viewer.setAttribute('aria-label', link.dataset.screenshot);
      image.src = link.href;
      zoom.setAttribute('aria-pressed', 'false');
      viewer.showModal();
      canvas.scrollTo(0, 0);
    });
  }

  viewer.querySelector('.screenshot-viewer__close').addEventListener('click', () => viewer.close());
  canvas.addEventListener('click', (event) => {
    if (event.target === canvas) viewer.close();
  });
  zoom.addEventListener('click', (event) => {
    const enlarge = zoom.getAttribute('aria-pressed') === 'false';
    const bounds = image.getBoundingClientRect();
    zoom.setAttribute('aria-pressed', String(enlarge));
    if (!enlarge || !event.detail) {
      canvas.scrollTo(0, 0);
      return;
    }

    // Center the selected part of a long screenshot at its original size.
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    canvas.scrollTo(x * image.width - canvas.clientWidth / 2, y * image.height - canvas.clientHeight / 2);
  });
}

const projectSlider = document.querySelector('.project-slider');
if (projectSlider && 'IntersectionObserver' in window) setupProjectSlider(projectSlider);

function setupProjectSlider(slider) {
  const track = slider.querySelector('.project-grid');
  const total = track.children.length;
  if (total < 2) return;
  const controls = slider.querySelector('.slider-controls');
  const range = controls.querySelector('[data-range]');
  const toggle = controls.querySelector('[data-pause]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 4000;
  let paused = motion.matches;
  let visible = false;
  let timer;
  let stride;
  let perView;

  function firstVisible() {
    return Math.max(0, Math.min(total - perView, Math.round(track.scrollLeft / stride)));
  }

  function updateRange() {
    const start = firstVisible() + 1;
    const text = perView === 1 ? String(start) : `${start}–${start + perView - 1}`;
    if (range.textContent !== text) range.textContent = text;
  }

  function measure() {
    const [first, second] = track.children;
    stride = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    perView = Math.min(total, Number(getComputedStyle(track).getPropertyValue('--columns')));
    updateRange();
  }

  function move(step) {
    const current = firstVisible();
    const last = total - perView;
    const wrap = step > 0 ? current === last : current === 0;
    // A partial last group shares cards with the previous group.
    const page = step > 0 ? Math.floor(current / perView) : Math.ceil(current / perView);
    const next = wrap ? (step > 0 ? 0 : last) : Math.min((page + step) * perView, last);
    // Skip a long animation through the entire portfolio when wrapping at either end.
    const animate = !motion.matches && !wrap;
    track.scrollTo({ left: next * stride, behavior: animate ? 'smooth' : 'instant' });
  }

  function schedule() {
    clearInterval(timer);
    if (paused || !visible || document.hidden) return;
    if (track.contains(document.activeElement) || slider.querySelector(':focus-visible')) return;
    timer = setInterval(() => move(1), interval);
  }

  function setPaused(value) {
    paused = value;
    toggle.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-label', paused ? toggle.dataset.play : toggle.dataset.pause);
    schedule();
  }

  for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      move(Number(button.dataset.step));
      schedule();
    });
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  motion.addEventListener('change', () => setPaused(motion.matches));
  slider.addEventListener('focusin', schedule);
  slider.addEventListener('focusout', schedule);
  document.addEventListener('visibilitychange', schedule);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(track);
  controls.hidden = false;
  measure();
  track.addEventListener('scroll', updateRange);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(track);
  else window.addEventListener('resize', measure);
  setPaused(paused);
}

const form = document.querySelector('.contact-panel form');
if (form) {
  const topic = form.elements.topic;
  const selected = new URLSearchParams(location.search).get('topic');
  if (Array.from(topic.options).some((option) => option.value === selected)) {
    topic.value = selected;
  }
  if (form.hasAttribute('data-draft')) {
    form.querySelector('fieldset').disabled = false;
    form.addEventListener('submit', prepareDraft);
  } else if (form.hasAttribute('data-live')) {
    setupLiveContact(form);
  }
}

async function prepareDraft(event) {
  event.preventDefault();
  const draftForm = event.currentTarget;
  const { name, email, topic, subject, message } = draftForm.elements;
  const body = [
    `${name.labels[0].textContent.trim()}: ${name.value.trim()}`,
    `${email.labels[0].textContent.trim()}: ${email.value.trim()}`,
    `${topic.selectedOptions[0].textContent.trim()}`,
    '',
    message.value.trim(),
  ].join('\n');

  if (draftForm.dataset.email) {
    location.href = `${draftForm.dataset.email}?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(body)}`;
    return;
  }

  const output = draftForm.querySelector('[data-draft-output]');
  const status = draftForm.querySelector('.form-status');
  const textarea = output.querySelector('textarea');
  textarea.value = `${subject.value.trim()}\n\n${body}`;
  output.hidden = false;
  try {
    await navigator.clipboard.writeText(textarea.value);
    status.textContent = draftForm.dataset.copied;
  } catch {
    status.textContent = draftForm.dataset.fallback;
    textarea.focus();
    textarea.select();
  }
}

// Live contact form. The site key is public; all other credentials stay in the Worker.
function setupLiveContact(form) {
  const fields = form.querySelector('fieldset');
  const button = form.querySelector('button[type="submit"]');
  const container = form.querySelector('[data-turnstile]');
  const verification = form.querySelector('[data-verification-status]');
  const status = form.querySelector('[data-submit-status]');
  const labels = form.dataset;
  let token = '';
  let widgetId;
  let widgetSize;
  let sending = false;
  let ready = false;
  const permitted = location.origin === labels.origin;

  function updateButton() {
    button.disabled = !permitted || !token || sending;
  }

  function verificationFailed(text) {
    token = '';
    verification.textContent = text;
    updateButton();
  }

  function renderWidget() {
    if (!ready || sending) return;
    const size = container.clientWidth < 300 ? 'compact' : 'flexible';
    if (widgetId !== undefined && size === widgetSize) return;
    if (widgetId !== undefined) window.turnstile.remove(widgetId);
    widgetId = undefined;
    widgetSize = size;
    verificationFailed(labels.formVerify);
    try {
      widgetId = window.turnstile.render(container, {
        sitekey: labels.sitekey,
        action: 'contact',
        language: document.documentElement.lang,
        theme: 'light',
        size,
        'response-field': false,
        'refresh-expired': 'auto',
        'refresh-timeout': 'auto',
        callback(value) {
          token = value;
          verification.textContent = '';
          updateButton();
        },
        'expired-callback': () => verificationFailed(labels.formExpired),
        'timeout-callback': () => verificationFailed(labels.formExpired),
        'error-callback': () => verificationFailed(labels.formVerifyError),
        'unsupported-callback': () => verificationFailed(labels.formVerifyError)
      });
    } catch {
      verificationFailed(labels.formVerifyError);
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!permitted || sending || !token || !form.reportValidity()) return;
    const { name, email, topic, subject, message, website } = form.elements;
    const payload = {
      name: name.value.trim(), email: email.value.trim(),
      topic: topic.selectedOptions[0].textContent.trim(),
      subject: subject.value.trim(), message: message.value.trim(),
      website: website.value, turnstileToken: token
    };
    if (['name', 'email', 'topic', 'subject', 'message'].some(key => !payload[key])) {
      status.textContent = labels.formInvalid;
      return;
    }
    sending = true;
    token = '';
    updateButton();
    fields.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = labels.formSending;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('Delivery failed');
      form.reset();
      status.textContent = labels.formSuccess;
    } catch {
      // Preserve entered data. A timeout does not prove non-delivery.
      status.textContent = labels.formError;
    } finally {
      clearTimeout(timeout);
      sending = false;
      fields.disabled = false;
      form.removeAttribute('aria-busy');
      verificationFailed(labels.formVerify);
      if (widgetId !== undefined) {
        try { window.turnstile.reset(widgetId); }
        catch { verificationFailed(labels.formVerifyError); }
      }
      renderWidget();
      updateButton();
    }
  });

  fields.disabled = false;
  updateButton();
  if (!permitted) {
    verification.textContent = labels.formLocal;
    return;
  }

  verification.textContent = labels.formLoading;
  // Load Turnstile only on the live contact page, not on other pages or local previews.
  window.vgContactTurnstileReady = () => {
    ready = true;
    renderWidget();
    if ('ResizeObserver' in window) new ResizeObserver(renderWidget).observe(container);
    else window.addEventListener('resize', renderWidget);
  };
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=vgContactTurnstileReady';
  script.async = true;
  script.onerror = () => verificationFailed(labels.formVerifyError);
  document.head.append(script);
}
