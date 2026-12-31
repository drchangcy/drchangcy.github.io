(() => {
  'use strict';
  const name = document.getElementById('semester-name');
  const count = document.getElementById('selected-count');
  const list = document.getElementById('instructor-list');
  const preview = document.getElementById('config-preview');
  const status = document.getElementById('copy-status');
  const all = document.getElementById('select-all');
  const none = document.getElementById('clear-all');
  const copy = document.getElementById('copy-settings');
  let loaded = false;
  const formInputs = () => [...list.querySelectorAll('input[type="checkbox"]')];
  const refresh = () => {
    if (!loaded) return;
    const checkboxes = formInputs();
    const activeCourses = checkboxes.filter(input => input.checked).map(input => input.value);
    count.textContent = activeCourses.length + ' of ' + checkboxes.length + ' courses enabled';
    preview.value = JSON.stringify({semester: name.value.trim() || 'Current semester', activeCourses}, null, 2) + '\n';
  };
  async function copyConfig() {
    if (!loaded) return;
    try {
      await navigator.clipboard.writeText(preview.value);
      status.textContent = 'Configuration copied. Open GitHub, select all in the editor, paste and commit.';
    } catch {
      preview.focus();
      preview.select();
      status.textContent = 'Select and copy the configuration manually, then paste it into the GitHub editor and commit.';
    }
  }
  copy.addEventListener('click', copyConfig);
  name.addEventListener('input', refresh);
  all.addEventListener('click', () => {formInputs().forEach(input => input.checked = true); refresh();});
  none.addEventListener('click', () => {formInputs().forEach(input => input.checked = false); refresh();});
  Promise.all([
    fetch('../courses/semester.json', {cache:'no-store'}).then(r => {if(!r.ok) throw Error('settings'); return r.json();}),
    fetch('../courses/index.html', {cache:'no-store'}).then(r => {if(!r.ok) throw Error('courses'); return r.text();})
  ]).then(([config, html]) => {
    if (typeof config.semester !== 'string' || !Array.isArray(config.activeCourses)) throw Error('invalid config');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const courses = [...doc.querySelectorAll('.course-card[data-course-code]')];
    if (!courses.length) throw Error('empty catalog');
    name.value = config.semester;
    for (const card of courses) {
      const code = card.dataset.courseCode;
      const label = document.createElement('label');
      label.className = 'instructor-course';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = code;
      input.checked = config.activeCourses.includes(code);
      input.addEventListener('change', refresh);
      const content = document.createElement('span');
      const heading = document.createElement('strong');
      heading.textContent = code;
      const subtitle = document.createElement('small');
      subtitle.textContent = card.querySelector('h3').textContent;
      content.append(heading, subtitle); label.append(input,content); list.append(label);
    }
    loaded = true;
    [name, all, none, copy].forEach(input => input.disabled = false);
    refresh();
  }).catch(() => {
    count.textContent = 'Unable to load the course catalog or settings. Reload the page or use the GitHub editor directly.';
    preview.value = '';
  });
})();
