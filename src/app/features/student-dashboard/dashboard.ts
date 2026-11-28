import { Component, computed, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { errText } from '../../core/interceptor';
import { Order, Purchase } from '../../core/models';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  template: `
  <div class="wrap dash-layout">
    <aside class="dash-side">
      <div class="dash-user">
        <span class="avatar lg">{{ initials() }}</span>
        <div><b>{{ auth.user()?.first_name }} {{ auth.user()?.last_name }}</b><small>{{ auth.user()?.email }}</small></div>
      </div>
      <nav class="dash-nav">
        @for (t of tabs; track t.k) {
          <a [routerLink]="[]" [queryParams]="{tab:t.k}" [class.on]="cur()===t.k">
            {{ t.l }}
            @if (t.k === 'purchases' && purchases().length) {<span class="n">{{ purchases().length }}</span>}
            @if (t.k === 'orders' && orders().length) {<span class="n">{{ orders().length }}</span>}
          </a>
        }
      </nav>
      <button class="btn ghost block sm" (click)="auth.logout()">Logout</button>
    </aside>

    <section>
      <div class="dash-head">
        <span class="eyebrow">My account</span>
        <h1>{{ heading() }}</h1>
        <p>{{ subheading() }}</p>
      </div>

      @switch (cur()) {
        @case ('purchases') {
          @if (loading()) {<div class="skeleton" style="height:160px"></div>}
          @else if (!purchases().length) {
            <div class="empty"><span class="icon-badge">📦</span><h3>No purchases yet</h3><p>Projects you buy will appear here with their downloadable files.</p><a class="btn" routerLink="/projects">Explore projects</a></div>
          } @else {
            @for (p of purchases(); track p.order_id + '-' + p.project_id) {
              <div class="card purchase-card">
                <div class="pc-head">
                  <b>Project #{{ p.project_id }}</b>
                  <span class="tag">Package tier {{ p.tier }}</span>
                </div>
                <small class="muted">Order #{{ p.order_id }}</small>
                @for (f of p.files; track f.id) {
                  <div class="file-row">
                    <span><span class="file-icon">{{ fileIcon(f.kind) }}</span>{{ f.name }} <small class="muted">({{ f.kind }})</small></span>
                    <button class="btn sm" (click)="download(f.id)">Download</button>
                  </div>
                } @empty {
                  <p class="muted small" style="margin:10px 0 0">No files are attached to this entitlement yet.</p>
                }
              </div>
            }
          }
        }

        @case ('downloads') {
          @if (!purchases().length) {
            <div class="empty"><span class="icon-badge">⬇️</span><h3>No downloads available</h3><p>Purchased files appear here.</p><a class="btn" routerLink="/projects">Explore projects</a></div>
          } @else {
            <div class="card table-wrap">
              <table>
                <thead><tr><th>File</th><th>Type</th><th></th></tr></thead>
                <tbody>
                  @for (f of allFiles(); track $index) {
                    <tr><td><span class="file-icon">{{ fileIcon(f.kind) }}</span>{{ f.name }}</td><td class="muted">{{ f.kind }}</td><td style="text-align:right"><button class="btn sm" (click)="download(f.id)">Download</button></td></tr>
                  }
                </tbody>
              </table>
            </div>
          }
        }

        @case ('orders') {
          @if (loading()) {<div class="skeleton" style="height:160px"></div>}
          @else if (!orders().length) {
            <div class="empty"><span class="icon-badge">🧾</span><h3>No orders yet</h3><p>Your payment history will appear here.</p><a class="btn" routerLink="/projects">Explore projects</a></div>
          } @else {
            <div class="card table-wrap">
              <table>
                <thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
                <tbody>
                  @for (o of orders(); track o.order_number) {
                    <tr>
                      <td><b>{{ o.order_number }}</b></td>
                      <td class="muted">{{ o.created_at | date:'mediumDate' }}</td>
                      <td><span class="tag" [class.free]="o.status==='paid'" [class.warn]="o.status!=='paid'">{{ o.status }}</span></td>
                      <td><b>₹{{ o.total }}</b></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
        }

        @case ('unavailable') {
          <div class="notice info">These features need backend endpoints that don’t exist yet. They’re shown here so the roadmap is visible — nothing is faked.</div>
          <div class="grid g2" style="margin-top:18px">
            @for (r of roadmap; track r.t) {
              <div class="card pad">
                <span class="icon-badge">{{ r.i }}</span>
                <h3 style="margin-top:12px">{{ r.t }}</h3>
                <p class="muted small" style="margin:0 0 8px">{{ r.d }}</p>
                <code>{{ r.e }}</code>
              </div>
            }
          </div>
        }

        @default {
          <div class="stat-grid">
            <div class="stat-card"><small>Orders</small><strong>{{ orders().length }}</strong></div>
            <div class="stat-card"><small>Purchased projects</small><strong>{{ purchases().length }}</strong></div>
            <div class="stat-card"><small>Files available</small><strong>{{ allFiles().length }}</strong></div>
          </div>

          <div class="card pad">
            <h3>Profile</h3>
            <div class="dash-user" style="margin-top:12px;padding-bottom:0;border:0">
              <span class="avatar lg">{{ initials() }}</span>
              <div>
                <b>{{ auth.user()?.first_name }} {{ auth.user()?.last_name }}</b>
                <small>{{ auth.user()?.email }}</small>
                <small>{{ auth.user()?.phone }}</small>
              </div>
            </div>
            <p class="muted small" style="margin-top:16px">Profile editing isn’t available yet — the backend exposes no update endpoint. Contact support if your details are wrong.</p>
          </div>

          @if (orders().length) {
            <div class="card table-wrap" style="margin-top:18px">
              <table>
                <thead><tr><th>Recent order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
                <tbody>
                  @for (o of orders().slice(0, 3); track o.order_number) {
                    <tr><td><b>{{ o.order_number }}</b></td><td class="muted">{{ o.created_at | date:'mediumDate' }}</td><td><span class="tag" [class.free]="o.status==='paid'" [class.warn]="o.status!=='paid'">{{ o.status }}</span></td><td>₹{{ o.total }}</td></tr>
                  }
                </tbody>
              </table>
            </div>
          }
        }
      }
    </section>
  </div>
  `,
})
export class Dashboard {
  auth = inject(AuthService);
  private api = inject(ApiService);
  private toast = inject(ToastService);

  tab = input<string>();
  cur = () => this.tab() || 'overview';
  tabs = [
    { k: 'overview', l: 'Overview' },
    { k: 'purchases', l: 'My purchases' },
    { k: 'orders', l: 'My orders' },
    { k: 'downloads', l: 'My downloads' },
    { k: 'unavailable', l: 'Wishlist · Requests · Chat' },
  ];
  roadmap = [
    { i: '♡', t: 'Wishlist', d: 'Save projects and get notified when a package changes.', e: 'GET/POST /wishlist' },
    { i: '✎', t: 'Project requests', d: 'Submit a custom topic and track its status.', e: 'POST /requests' },
    { i: '💬', t: 'Chat history', d: 'Persist conversations with the support assistant.', e: '/chat/conversations' },
    { i: '🧾', t: 'Invoice PDFs', d: 'Download a GST-ready invoice for each paid order.', e: 'GET /orders/{id}/invoice' },
  ];

  orders = signal<Order[]>([]);
  purchases = signal<Purchase[]>([]);
  loading = signal(true);
  allFiles = () => this.purchases().flatMap(p => p.files);
  initials = computed(() => {
    const u = this.auth.user();
    return u ? `${u.first_name[0] ?? ''}${u.last_name[0] ?? ''}`.toUpperCase() : '';
  });
  heading = computed(() => ({
    overview: 'Account overview', purchases: 'My purchases', orders: 'My orders',
    downloads: 'My downloads', unavailable: 'Coming soon',
  } as Record<string, string>)[this.cur()] ?? 'My account');
  subheading = computed(() => ({
    overview: 'A quick look at your orders, purchases and available files.',
    purchases: 'Every package you own, with its downloadable files.',
    orders: 'Payment history and confirmation status.',
    downloads: 'All files currently available to your account.',
    unavailable: 'Features planned for the next backend iteration.',
  } as Record<string, string>)[this.cur()] ?? '');

  constructor() {
    this.api.orders().subscribe({ next: o => this.orders.set(o), error: e => this.toast.err(errText(e)) });
    this.api.purchases().subscribe({
      next: p => { this.purchases.set(p); this.loading.set(false); },
      error: e => { this.loading.set(false); this.toast.err(errText(e)); },
    });
  }

  fileIcon(kind: string) {
    return ({ abstract: '▤', report: '▦', source: '⌘', ppt: '▶', dataset: '▥', other: '◆' } as Record<string, string>)[kind] ?? '◆';
  }
  download(id: number) {
    this.api.downloadLink(id).subscribe({
      next: r => { window.location.href = r.url; },
      error: e => this.toast.err(errText(e, 'Download not permitted')),
    });
  }
}
