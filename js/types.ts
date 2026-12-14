export type Category = 'frontend' | 'backend' | 'devops' | 'design' | 'ai' | 'career';
export type EventFormat = 'online' | 'offline';

export interface MeetupEvent {
  id: string;
  title: string;
  date: string; // ISO 8601, UTC
  city: string;
  format: EventFormat;
  category: Category;
  speaker: string;
  seatsTotal: number;
  seatsTaken: number;
  description: string;
  cover: string;
}

// Ответ GET /events: страница событий
export interface EventsPage {
  items: MeetupEvent[];
  total: number;
  page: number;
  limit: number;
}
