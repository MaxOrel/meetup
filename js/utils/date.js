// Даты для корешка билета. Intl.DateTimeFormat знает названия месяцев и дней недели.
// Форматтеры создаём один раз: конструктор дорогой, а вызывать format() — дёшево.
// Время показываем московское, как в афише: сервер хранит даты в UTC.

const TIME_ZONE = 'Europe/Moscow';
const dayFormat = new Intl.DateTimeFormat('ru-RU', { timeZone: TIME_ZONE, day: 'numeric' });
const monthFormat = new Intl.DateTimeFormat('ru-RU', { timeZone: TIME_ZONE, month: 'short' });
const weekdayFormat = new Intl.DateTimeFormat('ru-RU', { timeZone: TIME_ZONE, weekday: 'long' });
const timeFormat = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

// formatStub('2026-10-15T16:00:00.000Z') → { day: '15', month: 'окт', weekday: 'четверг', time: '19:00' }
export function formatStub(iso) {
  const date = new Date(iso);
  return {
    day: dayFormat.format(date),
    month: monthFormat.format(date).replace('.', ''), // «окт.» → «окт»
    weekday: weekdayFormat.format(date),
    time: timeFormat.format(date),
  };
}
