// Фильтр по категории: кнопки-чипы в панели. Выбранная — aria-pressed="true".

// initFilters(group, onChange) — onChange('design') вызывается при выборе новой категории
export function initFilters(group, onChange) {
  group.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip || chip.getAttribute('aria-pressed') === 'true') return;
    group.querySelectorAll('.chip').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === chip));
    });
    onChange(chip.dataset.category);
  });
}
