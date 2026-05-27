import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../config/api.config';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        AuthService,
        { provide: API_BASE_URL, useValue: 'http://localhost:8080' }
      ]
    });

    authService = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('deve salvar sessao ao autenticar', () => {
    authService.login({ email: 'user@example.com', password: '12345678' }).subscribe();

    const request = httpMock.expectOne('http://localhost:8080/api/auth/login');
    expect(request.request.method).toBe('POST');

    request.flush({
      accessToken: 'access',
      refreshToken: 'refresh',
      expiresAt: '2099-01-01T00:00:00Z',
      tokenType: 'Bearer',
      user: {
        userId: '1',
        name: 'User',
        email: 'user@example.com',
        role: 'CUSTOMER'
      }
    });

    expect(authService.isAuthenticated()).toBe(true);
    expect(authService.getAccessToken()).toBe('access');
  });
});
