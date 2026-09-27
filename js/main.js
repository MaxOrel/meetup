// Точка входа: index.html подключает только этот файл.
// Здесь нет логики — только сборка страницы из модулей.
import { applyFavorite, initFavorites } from './favorites.js';
import { initFilters } from './filters.js';
import initTheme from './theme.js';
import { fetchEvents } from './api.js';
import { renderCatalog } from './render.js';

const catalog = document.querySelector('#catalog');
const status = document.querySelector('#catalog-status');

initFavorites(catalog);
initTheme(document.querySelector('#theme-toggle'));

// ---------- Данные с сервера ----------

// Контроллер текущего запроса. Кликнули новую категорию раньше, чем пришёл ответ, —
// старый запрос отменяем, иначе его ответ может прийти позже и затереть новый.
let controller = null;

async function loadCatalog(category = 'all') {
  controller?.abort();
  controller = new AbortController();

  status.textContent = 'Загружаем события…';
  status.classList.remove('results--error');
  catalog.setAttribute('aria-busy', 'true');
  try {
    const page = await fetchEvents({ category, signal: controller.signal });
    renderCatalog(catalog, page.items);
    catalog.querySelectorAll('.card').forEach(applyFavorite);
    if (page.total === 0) {
      status.textContent = 'В этой категории пока нет событий';
    } else if (page.total > page.items.length) {
      status.textContent = `Найдено: ${page.total}, показаны первые ${page.items.length}`;
    } else {
      status.textContent = `Найдено: ${page.total}`;
    }
  } catch (error) {
    // Отменили сами — это не ошибка, новый запрос уже в пути
    if (error.name === 'AbortError') return;
    console.error(error);
    catalog.replaceChildren();
    status.textContent = 'Не удалось загрузить события. Проверьте, что API запущен.';
    status.classList.add('results--error');
  }
  catalog.removeAttribute('aria-busy');
}

initFilters(document.querySelector('.toolbar__filters'), loadCatalog);
loadCatalog();
