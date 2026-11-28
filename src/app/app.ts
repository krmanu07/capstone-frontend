import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
import { CartService } from './core/cart.service';
import { ToastService } from './core/toast.service';
import { Footer } from './layout/footer';
import { ChatWidget } from './features/chat/chat-widget';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Footer, ChatWidget],
  template: `
  <div class="topbar">
    <div class="wrap">
      <div class="dots">
        <span>Free project abstracts</span>
        <span>Instant downloads</span>
        <span>Secure Razorpay payments</span>
      </div>
      <a routerLink="/contact">Need help? Talk to us →</a>
    </div>
  </div>

  <header class="site-header">
    <div class="wrap nav-shell">
      <a routerLink="/" class="brand" aria-label="Capstone Project home">
        <span class="mark">
          <svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 6 5 13l15 7 15-7z" fill="#16C8D8"/>
            <path d="M11 17v7c0 2.6 4 4.8 9 4.8s9-2.2 9-4.8v-7l-9 4.2z" fill="#5B84FF"/>
            <circle cx="34" cy="15" r="1.8" fill="#16C8D8"/>
            <path d="M34 15v9" stroke="#16C8D8" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </span>
        <span>Capstone<b>Project</b></span>
      </a>

      <nav class="nav-links" [class.open]="menu()" (click)="menu.set(false)" aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{exact:true}">Home</a>
        <a routerLink="/projects" routerLinkActive="on">Explore Projects</a>
        <a routerLink="/categories" routerLinkActive="on">Categories</a>
        <a routerLink="/abstracts" routerLinkActive="on">Free Abstracts</a>
        <a routerLink="/assistance" routerLinkActive="on">Assistance</a>
        <a routerLink="/about" routerLinkActive="on">About</a>
        <a routerLink="/contact" routerLinkActive="on">Contact</a>
      </nav>

      <form class="searchbox" (submit)="search($event, q.value)" role="search">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
        </svg>
        <input #q placeholder="Search projects or technologies…" aria-label="Search projects"/>
      </form>

      <div class="nav-actions">
        <a routerLink="/cart" class="btn ghost sm cart-link" aria-label="Cart">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L22 7H6"/>
          </svg>
          Cart
          @if (cart.count()) {<span class="cart-count">{{ cart.count() }}</span>}
        </a>

        @if (auth.isLoggedIn()) {
          <a routerLink="/account" class="user-pill" title="My account">
            <span class="avatar">{{ initials() }}</span>
            <span class="name">{{ firstName() }}</span>
          </a>
          @if (auth.isAdmin()) {<a routerLink="/admin" class="btn ghost sm hide-sm">Admin</a>}
          <button class="btn sm" (click)="auth.logout()">Logout</button>
        } @else {
          <a routerLink="/login" class="btn ghost sm hide-sm">Sign in</a>
          <a routerLink="/register" class="btn sm">Get started</a>
        }
      </div>

      <button class="burger" [class.open]="menu()" (click)="menu.set(!menu())" [attr.aria-expanded]="menu()" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main><router-outlet/></main>
  <app-footer/>
  <app-chat-widget/>

  <div class="toasts" aria-live="polite">
    @for (t of toast.toasts(); track t.id) {<div class="toast" [class]="t.kind">{{ t.text }}</div>}
  </div>
  `,
})
export class App {
  auth = inject(AuthService);
  cart = inject(CartService);
  toast = inject(ToastService);
  private router = inject(Router);
  menu = signal(false);
  initials = computed(() => {
    const u = this.auth.user();
    return u ? `${u.first_name[0] ?? ''}${u.last_name[0] ?? ''}`.toUpperCase() : '';
  });
  firstName = computed(() => this.auth.user()?.first_name || 'Account');
  search(e: Event, v: string) {
    e.preventDefault();
    this.router.navigate(['/projects'], { queryParams: { q: v || null } });
  }
}
