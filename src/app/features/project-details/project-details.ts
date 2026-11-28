import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DomSanitizer, Title } from '@angular/platform-browser';
import { ApiService } from '../../core/api.service';
import { CartService } from '../../core/cart.service';
import { ToastService } from '../../core/toast.service';
import { Pkg, ProjectDetail } from '../../core/models';

@Component({
  selector: 'app-project-details',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    @if (loading()) {
      <div class="section"><div class="skeleton" style="height:420px"></div></div>
    } @else if (!p()) {
      <div class="section" style="max-width:620px;margin:0 auto">
        <div class="empty"><span class="icon-badge">🔎</span><h3>Project not found</h3><p>It may have been unpublished or the link is incorrect.</p><a class="btn" routerLink="/projects">Back to projects</a></div>
      </div>
    } @else {
      <div class="page-head" style="padding-bottom:0">
        <div class="crumbs"><a routerLink="/">Home</a><span>/</span><a routerLink="/projects">Projects</a><span>/</span><span>{{ p()!.title }}</span></div>
      </div>

      <div class="detail-layout">
        <div class="detail-main">
          <div class="meta-row">
            <span class="tag cy">{{ p()!.category }}</span>
            <span class="tag warn">{{ p()!.difficulty }}</span>
            @if (p()!.has_demo) {<span class="tag free">▶ Demo included</span>}
            @if (p()!.has_abstract) {<span class="tag">📄 Free abstract</span>}
          </div>

          <h1 class="detail-title">{{ p()!.title }}</h1>
          <p class="detail-lead">{{ p()!.short_description }}</p>
          <div class="meta-row">
            @for (t of p()!.technologies; track t) {<span class="tag outline">{{ t }}</span>}
          </div>

          <h2 id="demo" style="margin-top:30px">Project demonstration</h2>
          @if (video(); as v) {
            <div class="video-frame">
              @if (v.kind === 'mp4') {<video [src]="v.src" controls preload="metadata"></video>}
              @else {<iframe [src]="v.safe" title="Project demo" allowfullscreen loading="lazy" allow="fullscreen; picture-in-picture"></iframe>}
            </div>
          } @else {
            <div class="empty" style="padding:34px"><span class="icon-badge">🎬</span><h3 style="font-size:1rem">No demo video yet</h3><p style="margin:0">The demo will appear here once the project owner uploads it.</p></div>
          }

          @if (p()!.overview) {
            <h2 style="margin-top:32px">Overview</h2>
            <div class="prose">{{ p()!.overview }}</div>
          }
          @if (p()!.abstract) {
            <h2 style="margin-top:28px">Abstract</h2>
            <div class="prose">{{ p()!.abstract }}</div>
          }

          <h2 style="margin-top:32px">Files included</h2>
          <div class="card table-wrap">
            <table class="file-table">
              <thead><tr><th>File</th><th>Type</th><th>Access</th></tr></thead>
              <tbody>
                @for (f of p()!.files; track f.id) {
                  <tr>
                    <td><span class="file-icon">{{ fileIcon(f.kind) }}</span>{{ f.name }}</td>
                    <td class="muted">{{ f.kind }}</td>
                    <td>@if (f.is_free) {<span class="tag free">Free</span>} @else {<span class="tag">Paid</span>}</td>
                  </tr>
                } @empty {
                  <tr><td colspan="3" class="muted">No files listed for this project.</td></tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <aside>
          <div class="purchase-panel">
            <div class="purchase-head">
              <small>Complete package from</small>
              <div class="price">{{ p()!.is_free ? 'Free' : '₹' + p()!.from_price }} <span>{{ p()!.is_free ? '' : '+ tax at checkout' }}</span></div>
            </div>
            <div class="purchase-body">
              @if (abstractFile(); as a) {
                <a class="btn ghost block" [href]="api.abstractUrl(a.id)" download>📄 Download free abstract</a>
              } @else {
                <button class="btn ghost block" disabled>Abstract not available</button>
              }
              @if (p()!.demo_video_url) {
                <a class="btn ghost block" href="#demo" style="margin-top:8px">▶ Watch project demo</a>
              }

              <h3 style="margin:20px 0 10px">Choose a package</h3>
              @for (k of p()!.packages; track k.id) {
                <div class="pkg" [class.featured]="k.id === popularTier()">
                  <div class="pkg-top">
                    <b>{{ k.name }}</b>
                    @if (k.id === popularTier()) {<span class="popular">Most popular</span>}
                    <span class="amount">₹{{ k.price }}</span>
                  </div>
                  <p>{{ k.description }}</p>
                  <div class="pkg-actions">
                    <button class="btn sm ghost" (click)="add(k)">Add to cart</button>
                    <button class="btn sm" (click)="buy(k)">Buy now</button>
                  </div>
                </div>
              } @empty {
                <div class="notice info">This project has no paid packages yet. Download the free abstract or contact support.</div>
              }

              <div class="secure-note">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
                <span>Secure Razorpay checkout. Files unlock only after our server confirms payment — not when the browser says so.</span>
              </div>

              <a class="btn ghost block" routerLink="/contact" style="margin-top:10px">Ask a question</a>
            </div>
          </div>
        </aside>
      </div>
    }
  </div>
  `,
})
export class ProjectDetails {
  slug = input.required<string>();
  api = inject(ApiService);
  private cart = inject(CartService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private san = inject(DomSanitizer);
  private title = inject(Title);

  p = signal<ProjectDetail | null>(null);
  loading = signal(true);

  abstractFile = computed(() => this.p()?.files.find(f => f.is_free && f.kind === 'abstract'));
  popularTier = computed(() => this.p()?.packages.find(k => k.tier === 2)?.id ?? this.p()?.packages[0]?.id ?? -1);
  video = computed(() => {
    const u = this.p()?.demo_video_url;
    if (!u) return null;
    const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return { kind: 'embed', safe: this.san.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${yt[1]}`), src: '' };
    const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { kind: 'embed', safe: this.san.bypassSecurityTrustResourceUrl(`https://player.vimeo.com/video/${vm[1]}`), src: '' };
    return /\.mp4(\?|$)/i.test(u) ? { kind: 'mp4', safe: null as any, src: u } : null;
  });

  constructor() {
    effect(() => {
      this.loading.set(true);
      this.api.project(this.slug()).subscribe({
        next: d => { this.p.set(d); this.title.setTitle(`${d.title} | Capstone Project`); this.loading.set(false); },
        error: () => { this.p.set(null); this.loading.set(false); },
      });
    });
  }

  fileIcon(kind: string) {
    return ({ abstract: '▤', report: '▦', source: '⌘', ppt: '▶', dataset: '▥', other: '◆' } as Record<string, string>)[kind] ?? '◆';
  }
  add(k: Pkg) {
    const p = this.p()!;
    this.cart.add({ project_id: p.id, slug: p.slug, title: p.title, package_id: k.id, package_name: k.name, price: k.price });
    this.toast.ok(`${k.name} package added to cart`);
  }
  buy(k: Pkg) {
    this.add(k);
    this.router.navigateByUrl('/checkout');
  }
}
