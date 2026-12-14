// Всё общение с сервером — в этом модуле. Остальной код не знает ни адреса, ни формата запроса.
import { API_URL, PAGE_SIZE } from './config.js';
import type { Category, EventsPage } from './types.ts';

interface FetchEventsParams {
  category?: Category | 'all';
  signal?: AbortSignal;
}

// Для демо на вебинаре: http://localhost:5173/?_delay=2000 — сервер ответит через 2 секунды
const demoDelay = new URLSearchParams(window.location.search).get('_delay');

// fetchEvents({ category: 'design' }) → { items: [...], total, page, limit }
export async function fetchEvents({
  category = 'all',
  signal,
}: FetchEventsParams = {}): Promise<EventsPage> {
  const params = new URLSearchParams({ limit: String(PAGE_SIZE) });
  if (category !== 'all') params.set('category', category);
  if (demoDelay) params.set('_delay', demoDelay);

  const response = await fetch(`${API_URL}/events?${params}`, { signal });
  // fetch не считает ошибкой ответ 404 или 500 — проверяем сами
  if (!response.ok) {
    throw new Error(`Сервер ответил ${response.status}`);
  }
  return response.json() as Promise<EventsPage>;
}
