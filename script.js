// MeetUp Board — логика страницы.
// Вебинар 2: читаем атрибуты и управляем классами. Вебинар 3: функции и события.

const cards = document.querySelectorAll('.card');

// ---------- Чистые функции: получают данные, возвращают результат, DOM не трогают ----------

// pluralize(3, ['место', 'места', 'мест']) → 'места'
function pluralize(count, forms) {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return forms[0];
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) return forms[1];
  return forms[2];
}

// getSeatsLabel(0) → 'Мест нет', getSeatsLabel(21) → 'Осталось 21 место'
function getSeatsLabel(seatsLeft) {
  if (seatsLeft === 0) return 'Мест нет';
  return 'Осталось ' + seatsLeft + ' ' + pluralize(seatsLeft, ['место', 'места', 'мест']);
}

// ---------- Функции, которые меняют карточку ----------

// Мест нет → карточка получает модификатор card--sold-out.
// dataset всегда возвращает строку, поэтому переводим в число.
function markSoldOut(card) {
  const seatsLeft = Number(card.dataset.seatsLeft);
  if (seatsLeft === 0) {
    card.classList.add('card--sold-out');
  }
}

// Подпись мест считает функция, а не человек в разметке
function renderSeats(card) {
  const seatsLeft = Number(card.dataset.seatsLeft);
  const seats = card.querySelector('.card__seats');
  seats.textContent = getSeatsLabel(seatsLeft);
  seats.classList.toggle('card__seats--low', seatsLeft > 0 && seatsLeft <= 5);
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
cards.forEach(renderSeats);
cards.forEach(syncFavButton);
document.querySelector('#fav-counter').textContent = countFavorites();
