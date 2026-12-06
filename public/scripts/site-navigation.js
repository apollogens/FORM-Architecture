export async function enhanceNavigation() {
  if (document.readyState === 'loading') {
    await new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
  }
  if (!document.documentElement.hasAttribute('data-navigation-loading')) return;

  const button = document.querySelector('[data-menu-toggle]');
  const navigation = document.getElementById('primary-navigation');
  if (!button || !navigation) return;

  const desktop = document.defaultView.matchMedia('(min-width: 48rem)');

  function closeMenu() {
    button.setAttribute('aria-expanded', 'false');
    if (navigation.contains(document.activeElement)) button.focus();
    navigation.hidden = true;
  }

  function updateLayout() {
    if (desktop.matches) {
      navigation.hidden = false;
      if (document.activeElement === button) {
        navigation.querySelector('a[href]')?.focus();
      }
      button.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    } else {
      button.hidden = false;
      closeMenu();
    }
  }

  button.addEventListener('click', () => {
    if (navigation.hidden) {
      navigation.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    } else {
      closeMenu();
    }
  });

  button.closest('header').addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      closeMenu();
      button.focus();
    }
  });

  desktop.addEventListener('change', updateLayout);
  updateLayout();
  document.documentElement.dataset.js = 'enabled';
}
