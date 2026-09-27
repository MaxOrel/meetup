// Точка входа: index.html подключает только этот файл.
// Здесь нет логики — только сборка страницы из модулей.
import { applyFavorite, initFavorites } from './favorites.js';
import initTheme from './theme.js';
import { fetchEvents } from './api.js';
import { renderCatalog } from './render.js';

const catalog = document.querySelector('#catalog');
const status = document.querySelector('#catalog-status');

initFavorites(catalog);
initTheme(document.querySelector('#theme-toggle'));

// ---------- Данные с сервера ----------

async function loadCatalog() {
  status.textContent = 'Загружаем события…';
  status.classList.remove('results--error');
  try {
    const page = await fetchEvents();
    renderCatalog(catalog, page.items);
    catalog.querySelectorAll('.card').forEach(applyFavorite);
    status.textContent = page.total > page.items.length
      ? `Найдено: ${page.total}, показаны первые ${page.items.length}`
      : `Найдено: ${page.total}`;
  } catch (error) {
    // Сеть недоступна, сервер выключен или ответил ошибкой
    console.error(error);
    status.textContent = 'Не удалось загрузить события. Проверьте, что API запущен.';
    status.classList.add('results--error');
  }
}

loadCatalog();
