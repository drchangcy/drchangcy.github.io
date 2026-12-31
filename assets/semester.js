/* Shared semester availability. This is navigation behavior, not authentication. */
(() => {
  'use strict';
  const script = document.currentScript;
  const configURL = new URL('../courses/semester.json', script.src);
  const path = location.pathname.match(/\/courses\/([^/]+)(?:\/|$)/);
  const gated = document.body.hasAttribute('data-course-gate');
  const directory = document.body.hasAttribute('data-semester-directory');
  const status = document.getElementById('course-nav-status');

  function setGate(state, message) {
    document.body.dataset.courseState = state;
    if (status) {
      status.textContent = message || '';
      status.hidden = state === 'active';
    }
  }

  // The reusable instructor template remains inspectable, but copies in course folders
  // use their own course code inferred from the folder (no duplicate config required).
  if (gated && path?.[1] === '_template') {
    setGate('active');
    return;
  }

  if (!gated && !directory) return;

  function renderDirectory(config, unavailable = false) {
    const active = new Set(config?.activeCourses || []);
    const cards = [...document.querySelectorAll('.course-card[data-course-code]')];
    let count = 0;
    for (const card of cards) {
      const enabled = !unavailable && active.has(card.dataset.courseCode);
      if (enabled) count++;
      card.classList.toggle('course-inactive', !enabled);
      card.dataset.availability = enabled ? 'active' : 'inactive';
      const go = card.querySelector('.go');
      if (go) go.textContent = unavailable ? 'Availability unavailable' :
        enabled ? 'View weekly modules →' : 'Not offered this semester';
      // The muted card intentionally remains a link to a navigation-only course page.
      card.setAttribute('aria-label',
        card.dataset.courseCode + ' – ' + card.querySelector('h3').textContent +
        (unavailable ? ' – availability unavailable' : enabled ? ' – active this semester' : ' – not offered this semester'));
    }
    document.body.dataset.semesterReady = 'true';
    document.getElementById('semester-term').textContent = config?.semester || 'Semester';
    document.getElementById('semester-summary').textContent = unavailable
      ? 'Semester status could not be loaded. Course materials are unavailable through the course pages.'
      : count + ' active this semester · ' + (cards.length - count) + ' not offered';
  }

  fetch(configURL, {cache: 'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('Semester configuration could not be loaded');
      return response.json();
    })
    .then(config => {
      if (typeof config.semester !== 'string' || !Array.isArray(config.activeCourses) ||
          config.activeCourses.some(code => typeof code !== 'string' || !/^[A-Z]+[0-9]+$/.test(code))) {
        throw new Error('Invalid semester configuration');
      }
      if (directory) renderDirectory(config);
      if (gated) {
        const code = path?.[1]?.toUpperCase();
        if (code && config.activeCourses.includes(code)) {
          setGate('active');
        } else {
          setGate('inactive', (code ? code + ' · ' : '') + 'Not offered this semester');
        }
      }
    })
    .catch(() => {
      if (directory) renderDirectory(null, true);
      if (gated) setGate('unavailable', 'Course availability unavailable');
    });
})();
