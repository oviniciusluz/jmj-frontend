export interface Booking {
  bookingId: string;
  userId: string;
  startsAt: string;
  endsAt: string;
  status: string;
  notes?: string | null;
  canceledAt?: string | null;
}

export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
