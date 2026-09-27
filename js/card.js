// Всё, что меняет одну карточку. Модуль знает про разметку билета, но не про избранное в шапке.
import { getSeatsLabel } from './utils/format.js';

// Мест нет → карточка получает модификатор card--sold-out.
// dataset всегда возвращает строку, поэтому переводим в число.
export function markSoldOut(card) {
  const seatsLeft = Number(card.dataset.seatsLeft);
  if (seatsLeft === 0) {
    card.classList.add('card--sold-out');
  }
}

// Подпись мест считает функция, а не человек в разметке
export function renderSeats(card) {
  const seatsLeft = Number(card.dataset.seatsLeft);
  const seats = card.querySelector('.card__seats');
  seats.textContent = getSeatsLabel(seatsLeft);
  seats.classList.toggle('card__seats--low', seatsLeft > 0 && seatsLeft <= 5);
}

// Кнопка «В избранное» должна сообщать скринридеру своё состояние.
export function syncFavButton(card) {
  const isFavorite = card.classList.contains('card--favorite');
  const button = card.querySelector('.card__fav');
  button.setAttribute('aria-pressed', String(isFavorite));
  button.setAttribute('aria-label', isFavorite ? 'Убрать из избранного' : 'Добавить в избранное');
}
