import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, firstValueFrom, interval } from 'rxjs';
import { ApiService } from './api';

export interface User {
  id: string;
  username: string;
  email: string;
  role?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();
  private refreshInterval: any = null;
  private readonly REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

  constructor(private router: Router, private api: ApiService) {}

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  setCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
    this.currentUserSubject.next(user);
  }

  register(userData: { username: string; email: string; password: string }): Observable<any> {
    return this.api.post('auth/register', userData);
  }

  login(credentials: { email: string; password: string; rememberMe?: boolean }): Observable<any> {
    return this.api.post('auth/login', credentials);
  }

  forgotPassword(email: string): Observable<any> {
    return this.api.post('auth/forgot-password', { email });
  }

  resetPassword(data: { otp: string; newPassword: string }): Observable<any> {
    return this.api.post('auth/reset-password', data);
  }

  verifyEmail(token: string): Observable<any> {
    return this.api.get(`auth/verify-email?token=${token}`);
  }

  async initialize(): Promise<void> {
    const token = this.getToken();
    if (!token || this.currentUser) {
      this.startAutoRefresh();
      return;
    }

    try {
      const response: any = await firstValueFrom(this.api.get('auth/me'));
      if (response && response.id && response.username && response.email) {
        this.setCurrentUser({
          id: response.id.toString(),
          username: response.username,
          email: response.email,
          role: response.role
        });
      }
      this.startAutoRefresh();
    } catch (error) {
      this.logout();
    }
  }

  private startAutoRefresh(): void {
    if (!this.isAuthenticated() || this.refreshInterval) {
      return;
    }

    this.refreshInterval = setInterval(() => {
      this.refreshUserProfile();
    }, this.REFRESH_INTERVAL);
  }

  private stopAutoRefresh(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  private async refreshUserProfile(): Promise<void> {
    if (!this.isAuthenticated()) {
      this.stopAutoRefresh();
      return;
    }

    try {
      const response: any = await firstValueFrom(this.api.get('auth/me'));
      if (response && response.id) {
        const updatedUser: User = {
          id: response.id.toString(),
          username: response.username,
          email: response.email,
          role: response.role
        };

        // Only update if data changed
        const current = this.currentUser;
        if (JSON.stringify(current) !== JSON.stringify(updatedUser)) {
          this.setCurrentUser(updatedUser);
        }
      }
    } catch (error) {
      console.warn('Failed to refresh user profile:', error);
      // Don't logout on refresh failure, silently continue
    }
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    this.stopAutoRefresh();
    this.setCurrentUser(null);
    // Clear any other session data
    localStorage.clear();
    // Redirect to home
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && this.currentUser !== null;
  }
}

