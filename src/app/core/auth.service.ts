import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, switchMap, tap } from 'rxjs';
import { API } from './api.service';
import { User } from './models';

interface Tokens { access_token: string; refresh_token: string }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  user = signal<User | null>(null);
  isLoggedIn = computed(() => !!this.user());
  isAdmin = computed(() => this.user()?.role === 'admin');
  get access() { return localStorage.getItem('cp_at'); }
  get refreshToken() { return localStorage.getItem('cp_rt'); }

  private store(t: Tokens) { localStorage.setItem('cp_at', t.access_token); localStorage.setItem('cp_rt', t.refresh_token); }
  private loadMe() { return this.http.get<User>(`${API}/auth/me`).pipe(tap(u => this.user.set(u))); }

  init(): Promise<void> {
    return new Promise(res => {
      if (!this.access) return res();
      this.loadMe().subscribe({ next: () => res(), error: () => { this.clear(); res(); } });
    });
  }
  login(email: string, password: string) {
    return this.http.post<Tokens>(`${API}/auth/login`, { email, password }).pipe(
      tap(t => this.store(t)),
      switchMap(() => this.loadMe()),
      map(() => 0),
    );
  }
  register(body: object) {
    return this.http.post<Tokens>(`${API}/auth/register`, body).pipe(
      tap(t => this.store(t)),
      switchMap(() => this.loadMe()),
      map(() => 0),
    );
  }
  refresh(): Observable<Tokens> {
    return this.http.post<Tokens>(`${API}/auth/refresh`, { refresh_token: this.refreshToken }).pipe(tap(t => this.store(t)));
  }
  logout() {
    const rt = this.refreshToken;
    if (rt) this.http.post(`${API}/auth/logout`, { refresh_token: rt }).subscribe({ error: () => {} });
    this.clear(); this.router.navigateByUrl('/');
  }
  clear() { localStorage.removeItem('cp_at'); localStorage.removeItem('cp_rt'); this.user.set(null); }
}
