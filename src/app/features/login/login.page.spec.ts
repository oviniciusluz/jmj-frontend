import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { API_BASE_URL } from '../../core/config/api.config';
import { AuthService } from '../../core/auth/auth.service';
import { LoginPageComponent } from './login.page';

@Component({
  template: ''
})
class DummyBookingsComponent {}

describe('LoginPageComponent', () => {
  let fixture: ComponentFixture<LoginPageComponent>;
  let component: LoginPageComponent;
  let authService: Pick<AuthService, 'login'> & { loginCalls: number };

  beforeEach(async () => {
    authService = {
      loginCalls: 0,
      login: () => {
        authService.loginCalls += 1;
        return of({
          accessToken: 'a',
          refreshToken: 'b',
          expiresAt: '2099-01-01T00:00:00Z',
          tokenType: 'Bearer',
          user: {
            userId: '1',
            name: 'User',
            email: 'user@example.com',
            role: 'CUSTOMER'
          }
        });
      }
    };

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [
        provideRouter([{ path: 'bookings', component: DummyBookingsComponent }]),
        provideHttpClient(),
        { provide: AuthService, useValue: authService as unknown as AuthService },
        { provide: API_BASE_URL, useValue: 'http://localhost:8080' }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve chamar login quando formulario for valido', () => {
    component.form.controls.email.setValue('user@example.com');
    component.form.controls.password.setValue('12345678');

    component.submit();

    expect(authService.loginCalls).toBe(1);
  });
});
