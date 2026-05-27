import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { AuthResponse, AuthenticatedUser, LoginPayload, RegisterPayload } from './auth.models';

interface AuthState {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  tokenType: string;
  user: AuthenticatedUser;
}

const ACCESS_TOKEN_STORAGE_KEY = 'booking.access_token';
const REFRESH_TOKEN_STORAGE_KEY = 'booking.refresh_token';
const EXPIRES_AT_STORAGE_KEY = 'booking.expires_at';
const TOKEN_TYPE_STORAGE_KEY = 'booking.token_type';
const AUTH_USER_STORAGE_KEY = 'booking.user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  readonly authState = signal<AuthState | null>(this.readStateFromStorage());

  readonly isAuthenticated = (): boolean => {
    const state = this.authState();
    if (!state) {
      return false;
    }

    return new Date(state.expiresAt).getTime() > Date.now();
  };

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.httpClient
      .post<AuthResponse>(`${this.apiBaseUrl}/api/auth/login`, payload)
      .pipe(tap((response) => this.persistSession(response)));
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.httpClient
      .post<AuthResponse>(`${this.apiBaseUrl}/api/auth/register`, payload)
      .pipe(tap((response) => this.persistSession(response)));
  }

  logout(): void {
    localStorage.removeItem(ACCESS_TOKEN_STORAGE_KEY);
    localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
    localStorage.removeItem(EXPIRES_AT_STORAGE_KEY);
    localStorage.removeItem(TOKEN_TYPE_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_STORAGE_KEY);
    this.authState.set(null);
  }

  getAccessToken(): string | null {
    return this.authState()?.accessToken ?? null;
  }

  getTokenType(): string {
    return this.authState()?.tokenType ?? 'Bearer';
  }

  private persistSession(response: AuthResponse): void {
    const state: AuthState = {
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      expiresAt: response.expiresAt,
      tokenType: response.tokenType,
      user: response.user
    };

    localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, state.accessToken);
    localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, state.refreshToken);
    localStorage.setItem(EXPIRES_AT_STORAGE_KEY, state.expiresAt);
    localStorage.setItem(TOKEN_TYPE_STORAGE_KEY, state.tokenType);
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(state.user));
    this.authState.set(state);
  }

  private readStateFromStorage(): AuthState | null {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY);
    const refreshToken = localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY);
    const expiresAt = localStorage.getItem(EXPIRES_AT_STORAGE_KEY);
    const tokenType = localStorage.getItem(TOKEN_TYPE_STORAGE_KEY);
    const userAsJson = localStorage.getItem(AUTH_USER_STORAGE_KEY);

    if (!accessToken || !refreshToken || !expiresAt || !tokenType || !userAsJson) {
      return null;
    }

    try {
      const user = JSON.parse(userAsJson) as AuthenticatedUser;
      return { accessToken, refreshToken, expiresAt, tokenType, user };
    } catch {
      return null;
    }
  }
}
