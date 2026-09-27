// Переключатель темы. Экспорт по умолчанию: модуль делает одну вещь,
// и при импорте её можно назвать как угодно.

// Если тему ещё не выбирали, берём системную
function getCurrentTheme() {
  if (document.documentElement.dataset.theme) return document.documentElement.dataset.theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Кнопка называет действие: в тёмной теме предлагает светлую
function getThemeLabel(theme) {
  return theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
}

export default function initTheme(button) {
  button.textContent = getThemeLabel(getCurrentTheme());
  button.addEventListener('click', () => {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    button.textContent = getThemeLabel(nextTheme);
  });
}
