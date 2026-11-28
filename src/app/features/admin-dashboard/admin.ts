import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>Admin</span></div>
      <span class="eyebrow">Admin workspace</span>
      <h1>Admin dashboard</h1>
      <p class="lead">You’re signed in as an administrator. This area is intentionally read-only until the backend exposes admin endpoints.</p>
    </div>

    <div class="notice info" style="margin-top:18px">
      <b>Nothing here is faked.</b> The current backend has no <code>/admin/*</code> routes, so the UI shows the exact endpoints needed before management screens can be enabled.
    </div>

    <div class="grid g2" style="margin-top:22px">
      @for (r of rows; track r.area) {
        <div class="card pad">
          <div class="row" style="gap:12px;align-items:flex-start">
            <span class="icon-badge">{{ r.icon }}</span>
            <div>
              <h3 style="margin:0 0 4px">{{ r.area }}</h3>
              <p class="muted small" style="margin:0 0 10px">{{ r.desc }}</p>
              <code>{{ r.endpoints }}</code>
            </div>
          </div>
        </div>
      }
    </div>

    <div class="card pad" style="margin-top:22px">
      <h3>Working today</h3>
      <p class="muted small">These flows are live and use the real backend:</p>
      <div class="assist-grid">
        @for (w of working; track w) {
          <div class="assist-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>
            {{ w }}
          </div>
        }
      </div>
      <a class="btn ghost" routerLink="/projects" style="margin-top:18px">View the live catalogue →</a>
    </div>
  </div>
  `,
})
export class Admin {
  rows = [
    { icon: '📊', area: 'Dashboard & analytics', desc: 'Revenue, orders, views and conversion metrics.', endpoints: 'GET /admin/dashboard, /admin/analytics' },
    { icon: '🗂️', area: 'Projects & packages', desc: 'Create, publish and price project packages.', endpoints: 'CRUD /admin/projects, /admin/packages' },
    { icon: '📤', area: 'File uploads', desc: 'Upload abstracts, reports, source archives and datasets.', endpoints: 'POST /admin/projects/{id}/files' },
    { icon: '🏷️', area: 'Categories', desc: 'Manage domains, icons and display order.', endpoints: 'CRUD /admin/categories' },
    { icon: '💳', area: 'Orders & payments', desc: 'Inspect Razorpay orders, refunds and failed payments.', endpoints: 'GET /admin/orders, /admin/payments' },
    { icon: '👥', area: 'Students', desc: 'Search users, manage access and deactivate accounts.', endpoints: 'GET/PATCH /admin/users' },
    { icon: '✉️', area: 'Enquiries & content', desc: 'Support requests, chat logs and site content.', endpoints: '/admin/requests, /admin/chats, /admin/content' },
  ];
  working = [
    'Catalogue browsing with filters and pagination',
    'Free abstract downloads',
    'Registration, login, token refresh and logout',
    'Order history and purchased-file downloads',
    'Server-side entitlement checks on every download',
  ];
}
