// Вебинар 2: читаем атрибуты карточек и управляем классами-состояниями.
// Событий (кликов) здесь пока нет — они появятся на вебинаре 3.

const cards = document.querySelectorAll('.card');

// Мест нет → карточка получает модификатор card--sold-out.
// dataset всегда возвращает строку, поэтому переводим в число.
function markSoldOut(card) {
  const seatsLeft = Number(card.dataset.seatsLeft);
  if (seatsLeft === 0) {
    card.classList.add('card--sold-out');
  }
}

// Кнопка «В избранное» должна сообщать скринридеру своё состояние.
function syncFavButton(card) {
  const isFavorite = card.classList.contains('card--favorite');
  const button = card.querySelector('.card__fav');
  button.setAttribute('aria-pressed', String(isFavorite));
  button.setAttribute('aria-label', isFavorite ? 'Убрать из избранного' : 'Добавить в избранное');
}

function countFavorites() {
  return document.querySelectorAll('.card--favorite').length;
}

cards.forEach(markSoldOut);
cards.forEach(syncFavButton);
document.querySelector('#fav-counter').textContent = countFavorites();
