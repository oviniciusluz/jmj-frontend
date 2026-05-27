import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Booking, PageResponse } from './booking.models';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  listMine(): Observable<PageResponse<Booking>> {
    return this.httpClient.get<PageResponse<Booking>>(`${this.apiBaseUrl}/api/bookings`);
  }
}
