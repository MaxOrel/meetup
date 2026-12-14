// Превращаем объект события в карточку по шаблону <template id="card-template">.
import { markSoldOut, renderSeats } from './card.js';
import { formatStub } from './utils/date.js';

const CATEGORY_LABELS = {
  frontend: 'Фронтенд',
  backend: 'Бэкенд',
  devops: 'DevOps',
  design: 'Дизайн',
  ai: 'AI',
  career: 'Карьера',
};

const template = document.querySelector('#card-template');

// createCard(event) → <article class="card"> с заполненными полями
export function createCard(event) {
  // content — фрагмент с разметкой шаблона. cloneNode(true) копирует его вместе со всеми детьми.
  const card = template.content.firstElementChild.cloneNode(true);
  const stub = formatStub(event.date);

  // Данные — в data-атрибуты: по ним работают CSS (цвет категории) и card.js (места)
  card.dataset.eventId = event.id;
  card.dataset.category = event.category;
  card.dataset.format = event.format;
  card.dataset.seatsLeft = String(event.seatsTotal - event.seatsTaken);

  // Только textContent: данные с сервера — это текст, а не HTML
  card.querySelector('.card__date').dateTime = event.date;
  card.querySelector('.card__day').textContent = stub.day;
  card.querySelector('.card__month').textContent = stub.month;
  card.querySelector('.card__time').textContent = stub.time;
  card.querySelector('.card__weekday').textContent = stub.weekday;
  card.querySelector('.card__cover').src = event.cover;
  card.querySelector('.card__category').textContent = CATEGORY_LABELS[event.category];
  card.querySelector('.card__link').textContent = event.title;
  card.querySelector('.card__link').href = `#${event.id}`;
  card.querySelector('.card__place').textContent =
    event.format === 'offline' ? `${event.city}, офлайн` : 'Онлайн';
  card.querySelector('.card__speaker').textContent = event.speaker;

  renderSeats(card);
  markSoldOut(card);
  return card;
}

// Все карточки сначала собираем во фрагмент, потом вставляем в страницу одним действием
export function renderCatalog(catalog, events) {
  const fragment = document.createDocumentFragment();
  events.forEach((event) => fragment.append(createCard(event)));
  catalog.replaceChildren(fragment);
}
