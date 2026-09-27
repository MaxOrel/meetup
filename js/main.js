// Точка входа: index.html подключает только этот файл.
// Здесь нет логики — только сборка страницы из модулей.
import { markSoldOut, renderSeats } from './card.js';
import { initFavorites } from './favorites.js';
import initTheme from './theme.js';

const cards = document.querySelectorAll('.card');

cards.forEach(markSoldOut);
cards.forEach(renderSeats);
initFavorites(cards);

initTheme(document.querySelector('#theme-toggle'));
