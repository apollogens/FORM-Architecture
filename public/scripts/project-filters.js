const filters = document.querySelector('[data-project-filters]');
const list = document.getElementById('project-list');
const status = document.querySelector('[data-project-status]');

if (filters && list && status) {
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const projects = [...list.querySelectorAll('[data-project-category]')];

  function matches(project, category) {
    return category === 'all' || project.dataset.projectCategory === category;
  }

  for (const button of buttons) {
    const category = button.dataset.filter;
    const count = projects.filter((project) => matches(project, category)).length;
    button.querySelector('[data-count]').textContent = String(count).padStart(2, '0');

    button.addEventListener('click', () => {
      button.focus({ preventScroll: true });
      if (button.getAttribute('aria-pressed') === 'true') return;

      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }

      for (const project of projects) {
        project.hidden = !matches(project, category);
      }

      list.toggleAttribute('data-filtered', category !== 'all');
      status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown.`;
    });
  }

  filters.hidden = false;
}
