'use strict';

function normalizeSearch(value) {
  return value.normalize('NFC').toLocaleLowerCase(document.documentElement.lang)
    .replace(/[’ʼ]/g, "'").trim().replace(/\s+/g, ' ');
}

function updateProjects({ category, query }) {
  const other = document.querySelector('.other-work');
  const count = other.querySelectorAll('li:not([hidden])').length;
  other.querySelector('summary span').textContent = count;
  other.hidden = count === 0;
  other.open = Boolean(query && count);

  for (const group of document.querySelectorAll('#projects [data-category]')) {
    const grid = group.querySelector('.project-grid');
    grid.hidden = !grid.querySelector('.project-card:not([hidden])');
    group.hidden = grid.hidden && !group.querySelector('.other-work:not([hidden])');
    group.querySelector('h2').hidden = category !== 'all';
  }
}

function setupSearch(onChange) {
  const panel = document.querySelector('[data-search]');
  const input = panel.elements.query;
  const buttons = panel.querySelectorAll('[data-filter]');
  const meta = panel.querySelector('.search-meta');
  const results = panel.querySelector('[data-results]');
  const empty = panel.querySelector('.search-empty');
  const hint = empty.querySelector('[data-hint]');
  const showAll = empty.querySelector('[data-show-all]');
  const items = Array.from(document.querySelectorAll('[data-search-text]'), element => ({
    element,
    text: normalizeSearch(element.dataset.searchText),
    category: element.closest('[data-category]').dataset.category,
  }));
  let category = 'all';

  function render() {
    const query = normalizeSearch(input.value);
    const terms = query.split(' ');
    let count = 0;
    let textMatches = 0;
    for (const item of items) {
      const found = terms.every(term => item.text.includes(term));
      const matches = found && (category === 'all' || item.category === category);
      item.element.hidden = !matches;
      if (found) textMatches++;
      if (matches) count++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }
    meta.hidden = query === '' && category === 'all';
    results.textContent = meta.hidden ? ''
      : results.dataset.results.replace('{count}', count).replace('{total}', items.length);
    empty.hidden = count > 0;
    if (count === 0) {
      const selected = panel.querySelector('[data-filter][aria-pressed="true"]');
      hint.textContent = textMatches
        ? hint.dataset.filterHint.replace('{filter}', selected.textContent)
        : hint.dataset.hint;
      showAll.hidden = textMatches === 0;
      showAll.querySelector('span').textContent = `(${textMatches})`;
    }
    onChange?.({ category, query });
  }

  panel.addEventListener('submit', event => event.preventDefault());
  showAll.addEventListener('click', () => {
    category = 'all';
    render();
    input.focus();
  });
  panel.addEventListener('reset', event => {
    event.preventDefault();
    input.value = '';
    category = 'all';
    render();
    input.focus();
  });
  input.addEventListener('input', render);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      category = button.dataset.filter;
      render();
    });
  }
  render();
  panel.hidden = false;
}

if (document.querySelector('#projects')) setupSearch(updateProjects);
