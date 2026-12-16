'use strict';

const courses = document.querySelector('[data-courses]');
const courseNav = courses.querySelector('.course-nav');
const courseLinks = Array.from(courseNav.querySelectorAll('a'));
const coursePanels = Array.from(courses.querySelectorAll('.course'));

function showCourse(hash) {
  for (const link of courseLinks) {
    link.setAttribute('aria-current', String(link.hash === hash));
  }
  for (const panel of coursePanels) {
    panel.hidden = '#' + panel.id !== hash;
  }
}

function showCourseFromLocation() {
  const matches = courseLinks.filter(link => !link.hidden);
  const selectedLink = matches.find(link => link.hash === location.hash) ?? matches[0];
  courseNav.hidden = !selectedLink;
  showCourse(selectedLink?.hash);
}

function setupGallery(gallery) {
  const slides = Array.from(gallery.querySelectorAll('figure'));
  const controls = gallery.querySelector('.course-gallery__controls');
  const thumbnails = Array.from(controls.querySelectorAll('[data-gallery-index]'));
  let selected = 0;

  function showSlide(index) {
    selected = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== selected; });
    thumbnails.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === selected));
    });
  }

  showSlide(0);
  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const index = button.dataset.galleryIndex;
    showSlide(index === undefined ? selected + Number(button.dataset.galleryMove) : Number(index));
  });
}

function setupTabs(details) {
  const tabList = details.querySelector('.course-tabs');
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

  for (const [index, panel] of panels.entries()) {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
  }

  function selectTab(index) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
  }

  selectTab(0);
  tabList.hidden = false;
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTab(next);
      tabs[next].focus();
    });
  });
}

for (const course of coursePanels) {
  setupGallery(course.querySelector('[data-gallery]'));
  setupTabs(course.querySelector('[data-course-details]'));
}

setupSearch(showCourseFromLocation);
window.addEventListener('hashchange', () => {
  const target = courseLinks.find(link => link.hash === location.hash);
  if (target?.hidden) document.querySelector('[data-search]').reset();
  else showCourseFromLocation();
});
courseNav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  showCourse(link.hash);
});
