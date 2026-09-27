// Избранное: клик по звезде и счётчик в шапке.
import { syncFavButton } from './card.js';

// Эти функции не экспортируются — снаружи модуля их не видно
function countFavorites() {
  return document.querySelectorAll('.card--favorite').length;
}

function updateCounter() {
  document.querySelector('#fav-counter').textContent = countFavorites();
}

// event.currentTarget — элемент, на котором висит обработчик (кнопка),
// event.target — то, по чему кликнули на самом деле (может быть иконка внутри кнопки).
function handleFavClick(event) {
  const card = event.currentTarget.closest('.card');
  card.classList.toggle('card--favorite');
  syncFavButton(card);
  updateCounter();
}

// Наружу отдаём одну функцию: «подключи избранное к этим карточкам»
export function initFavorites(cards) {
  cards.forEach((card) => {
    syncFavButton(card);
    card.querySelector('.card__fav').addEventListener('click', handleFavClick);
  });
  updateCounter();
}
