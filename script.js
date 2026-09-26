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

function updateCounter() {
  document.querySelector('#fav-counter').textContent = countFavorites();
}

// ---------- События ----------

// Обработчик — обычная функция. Браузер сам вызовет её при клике и передаст объект события.
// event.currentTarget — элемент, на котором висит обработчик (кнопка),
// event.target — то, по чему кликнули на самом деле (может быть иконка внутри кнопки).
function handleFavClick(event) {
  const card = event.currentTarget.closest('.card');
  card.classList.toggle('card--favorite');
  syncFavButton(card);
  updateCounter();
}

cards.forEach(markSoldOut);
cards.forEach(renderSeats);
cards.forEach(syncFavButton);
updateCounter();

// Передаём саму функцию, а не её результат: handleFavClick, а не handleFavClick()
cards.forEach((card) => {
  card.querySelector('.card__fav').addEventListener('click', handleFavClick);
});

// ---------- Тема ----------

const themeButton = document.querySelector('#theme-toggle');

// Если тему ещё не выбирали, берём системную
function getCurrentTheme() {
  if (document.documentElement.dataset.theme) return document.documentElement.dataset.theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Кнопка называет действие: в тёмной теме предлагает светлую
function getThemeLabel(theme) {
  return theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
}

function toggleTheme() {
  const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  themeButton.textContent = getThemeLabel(nextTheme);
}

themeButton.textContent = getThemeLabel(getCurrentTheme());
themeButton.addEventListener('click', toggleTheme);
