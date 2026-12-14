// @ts-check
// Первая строка включает проверку TypeScript для этого JS-файла. Типы — в JSDoc-комментариях.

// Чистые функции форматирования: получают данные, возвращают строку, DOM не трогают.
// Именованный экспорт: при импорте пишем то же имя в фигурных скобках.

/**
 * pluralize(3, ['место', 'места', 'мест']) → 'места'
 * @param {number} count
 * @param {[string, string, string]} forms — для 1, для 2–4, для 5 и больше
 * @returns {string}
 */
export function pluralize(count, forms) {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return forms[0];
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14))
    return forms[1];
  return forms[2];
}
/**
 * getSeatsLabel(0) → 'Мест нет', getSeatsLabel(21) → 'Осталось 21 место'
 * @param {number} seatsLeft
 * @returns {string}
 */
export function getSeatsLabel(seatsLeft) {
  if (seatsLeft === 0) return 'Мест нет';
  return 'Осталось ' + seatsLeft + ' ' + pluralize(seatsLeft, ['место', 'места', 'мест']);
}
