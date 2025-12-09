export interface Reservation {
  id: string;
  date: string; // ISO string YYYY-MM-DD
  committeeName: string;
  createdAt: number;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  reservation?: Reservation;
}