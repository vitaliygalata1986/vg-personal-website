'use strict';

const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
document.documentElement.dataset.enhanced = '';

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

const projectSlider = document.querySelector('.project-slider');
if (projectSlider) setupProjectSlider(projectSlider);

function setupProjectSlider(slider) {
  const track = slider.querySelector('.project-grid');
  const controls = slider.querySelector('.slider-controls');
  const toggle = controls.querySelector('[data-pause]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 5000;
  let paused = motion.matches;
  let hovered = false;
  let visible = false;
  let timer;

  function move(step) {
    const [first, second] = track.children;
    if (!second) return;
    const stride = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const positions = Math.round((track.scrollWidth - track.clientWidth) / stride) + 1;
    const current = Math.round(track.scrollLeft / stride);
    const next = (current + step + positions) % positions;
    // Skip a long animation through the entire portfolio when wrapping at either end.
    const animate = !motion.matches && Math.abs(next - current) === 1;
    track.scrollTo({ left: next * stride, behavior: animate ? 'smooth' : 'instant' });
  }

  function schedule() {
    clearInterval(timer);
    if (paused || hovered || !visible || document.hidden) return;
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
  slider.addEventListener('pointerenter', () => {
    hovered = true;
    schedule();
  });
  slider.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });
  slider.addEventListener('focusin', schedule);
  slider.addEventListener('focusout', schedule);
  document.addEventListener('visibilitychange', schedule);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(track);
  controls.hidden = false;
  setPaused(paused);
}

const filters = document.querySelector('[data-filters]');
if (filters) {
  filters.hidden = false;
  const groups = document.querySelectorAll('#projects [data-category]');
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const { filter } = button.dataset;
    for (const item of filters.querySelectorAll('button')) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    for (const group of groups) {
      group.hidden = filter !== 'all' && group.dataset.category !== filter;
    }
    document.querySelectorAll('#projects [data-category] > h2').forEach((heading) => {
      heading.hidden = filter === 'all';
    });
  });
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
