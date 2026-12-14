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
