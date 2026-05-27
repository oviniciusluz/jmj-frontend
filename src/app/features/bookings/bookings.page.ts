import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Booking } from '../../core/bookings/booking.models';
import { BookingService } from '../../core/bookings/booking.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-bookings-page',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './bookings.page.html',
  styleUrl: './bookings.page.css'
})
export class BookingsPageComponent implements OnInit {
  private readonly bookingService = inject(BookingService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly bookings = signal<Booking[]>([]);

  readonly user = this.authService.authState;

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.bookingService.listMine().subscribe({
      next: (response) => {
        this.bookings.set(response.items);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        const backendMessage =
          (error.error as { message?: string } | null)?.message ??
          'Nao foi possivel carregar as reservas.';
        this.errorMessage.set(backendMessage);
        this.isLoading.set(false);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
