import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthResponse, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  user$ = this.userSubject.asObservable();

  constructor(private api: ApiService) {}

  login(credentials: { email: string; password: string }) {
    return this.api.post<AuthResponse>('/auth/login', credentials).pipe(
      tap((res) => this.saveSession(res))
    );
  }

  register(data: { name: string; email: string; password: string; course: string; yearLevel: string }) {
    return this.api.post<AuthResponse>('/auth/register', data).pipe(
      tap((res) => this.saveSession(res))
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.userSubject.next(null);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  getCurrentUser() {
    return this.userSubject.value;
  }

  isLoggedIn() {
    return !!this.getToken();
  }

  private saveSession(res: AuthResponse) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this.userSubject.next(res.user);
  }

  private getStoredUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}