// Точка входа: index.html подключает только этот файл.
// Здесь нет логики — только сборка страницы из модулей.
import { markSoldOut, renderSeats } from './card.js';
import { initFavorites } from './favorites.js';
import initTheme from './theme.js';
import { fetchEvents } from './api.js';

const cards = document.querySelectorAll('.card');

cards.forEach(markSoldOut);
cards.forEach(renderSeats);
initFavorites(cards);

initTheme(document.querySelector('#theme-toggle'));

// ---------- Данные с сервера ----------

const status = document.querySelector('#catalog-status');

async function loadCatalog() {
  status.textContent = 'Загружаем события…';
  status.classList.remove('results--error');
  try {
    const page = await fetchEvents();
    console.log('Ответ сервера:', page);
    status.textContent = `Найдено: ${page.total}`;
  } catch (error) {
    // Сеть недоступна, сервер выключен или ответил ошибкой
    console.error(error);
    status.textContent = 'Не удалось загрузить события. Проверьте, что API запущен.';
    status.classList.add('results--error');
  }
}

loadCatalog();
