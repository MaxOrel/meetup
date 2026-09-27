// Избранное: клик по звезде и счётчик в шапке.
import { syncFavButton } from './card.js';

// Избранное храним в Set по id, а не в классах карточек:
// карточки пересоздаются при каждой загрузке, а Set остаётся.
const favoriteIds = new Set();

function updateCounter() {
  document.querySelector('#fav-counter').textContent = favoriteIds.size;
}

// Новая карточка получает состояние из Set
export function applyFavorite(card) {
  card.classList.toggle('card--favorite', favoriteIds.has(card.dataset.eventId));
  syncFavButton(card);
}

// Делегирование: один обработчик на весь каталог. Карточки, которые придут с сервера позже,
// своих обработчиков не имеют — клик по их звезде всплывёт до каталога.
export function initFavorites(catalog) {
  catalog.addEventListener('click', (event) => {
    const button = event.target.closest('.card__fav');
    if (!button) return;
    const card = button.closest('.card');
    const id = card.dataset.eventId;
    if (favoriteIds.has(id)) favoriteIds.delete(id);
    else favoriteIds.add(id);
    applyFavorite(card);
    updateCounter();
  });
  updateCounter();
}
