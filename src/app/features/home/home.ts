import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Category, ProjectCard } from '../../core/models';
import { ProjectCardComponent } from '../../shared/components/project-card';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProjectCardComponent, Reveal],
  template: `
  <section class="hero">
    <div class="hero-bg" aria-hidden="true"><span class="orb orb-1"></span><span class="orb orb-2"></span></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="hero-pill enter"><i></i> Final-year projects · 2026 edition</span>
        <h1 class="enter d1">Build a project you’re <span class="gradient-text">proud to defend.</span></h1>
        <p class="lead enter d2">Explore innovative engineering projects, watch real demonstrations, download free abstracts and get complete, working solutions with expert guidance.</p>

        <form class="hero-search enter d2" (submit)="go($event, q.value)" role="search">
          <div class="field-wrap">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input #q placeholder="Try “plant disease”, “IoT” or “BERT”…" aria-label="Search projects"/>
          </div>
          <button class="btn">Search</button>
        </form>

        <div class="hero-actions enter d3">
          <a class="btn lg" routerLink="/projects">Explore projects</a>
          <a class="btn lg ghost" routerLink="/abstracts">Download free abstracts</a>
        </div>

        <div class="trust-row enter d3">
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg> No sign-up for abstracts</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg> Files unlock after payment</span>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg> Viva-ready documentation</span>
        </div>
      </div>

      <div class="hero-visual enter d2">
        @if (featured(); as f) {
          <article class="preview">
            <a class="preview-cover" [routerLink]="['/projects', f.slug]">
              @if (f.thumbnail_url) {<img [src]="f.thumbnail_url" [alt]="f.title" loading="eager"/>}
              <span class="badge solid">Featured project</span>
            </a>
            <div class="preview-body">
              <div><span class="tag cy">{{ f.category }}</span><span class="tag warn">{{ f.difficulty }}</span>@if (f.has_demo) {<span class="tag free">Demo</span>}</div>
              <h3><a [routerLink]="['/projects', f.slug]">{{ f.title }}</a></h3>
              <p>{{ f.short_description }}</p>
              <div class="preview-meta">
                <div><small class="muted">Starting at</small><br/><strong>{{ f.is_free ? 'Free' : '₹' + f.from_price }}</strong></div>
                <a class="btn sm" [routerLink]="['/projects', f.slug]">View project →</a>
              </div>
            </div>
          </article>
          <div class="float-card fc-1"><span class="dot">✓</span> Verified files</div>
          <div class="float-card fc-2"><span class="dot">⚡</span> Instant download</div>
        } @else {
          <div class="preview" style="padding:18px">
            <div class="skeleton" style="height:200px"></div>
            <div class="skeleton" style="height:18px;margin:14px 0 8px"></div>
            <div class="skeleton" style="height:14px;width:70%"></div>
          </div>
        }
      </div>
    </div>

    <div class="wrap hero-stats">
      <div class="stat"><strong>{{ total() || 12 }}</strong><small>Curated projects</small></div>
      <div class="stat"><strong>{{ cats().length || 20 }}</strong><small>Engineering domains</small></div>
      <div class="stat"><strong>Free</strong><small>Abstracts to download</small></div>
      <div class="stat"><strong>100%</strong><small>Server-verified access</small></div>
    </div>
  </section>

  <section class="section" appReveal>
    <div class="wrap">
      <div class="section-head split">
        <div><span class="eyebrow">Browse by domain</span><h2>Find your project category</h2><p>From AI and IoT to full-stack and embedded systems — start with the field you know best.</p></div>
        <a class="link-arrow" routerLink="/categories">View all categories</a>
      </div>
      @if (cats().length) {
        <div class="grid g4">
          @for (c of cats().slice(0, 12); track c.id) {
            <a class="cat-tile" [routerLink]="['/projects']" [queryParams]="{category:c.slug}">
              <span class="icon-badge">{{ c.icon }}</span>
              <span><b>{{ c.name }}</b><small>Explore projects</small></span>
              <span class="arrow">→</span>
            </a>
          }
        </div>
      } @else if (loading()) {
        <div class="grid g4">@for (i of [1,2,3,4,5,6,7,8]; track i) {<div class="skeleton" style="height:82px"></div>}</div>
      }
    </div>
  </section>

  <section class="section alt" appReveal>
    <div class="wrap">
      <div class="section-head split">
        <div><span class="eyebrow">Fresh from the catalogue</span><h2>Recently added projects</h2><p>Complete packages with source code, reports, presentations and datasets.</p></div>
        <a class="link-arrow" routerLink="/projects">Browse all projects</a>
      </div>
      @if (loading()) {
        <div class="grid g3">@for (i of [1,2,3]; track i) {<div class="skeleton" style="height:360px"></div>}</div>
      } @else if (error()) {
        <div class="notice">Could not load projects. Make sure the API is running at <code>/api/v1</code>.</div>
      } @else if (!latest().length) {
        <div class="empty"><span class="icon-badge">📚</span><h3>No projects published yet</h3><p>Add projects from the admin area or run the demo seed script.</p></div>
      } @else {
        <div class="grid g3">@for (p of latest(); track p.id) {<app-project-card [p]="p"/>}</div>
      }
    </div>
  </section>

  <section class="section" appReveal>
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">What you get</span>
        <h2>Everything you need to finish strong</h2>
        <p>One project package covers the code, the report and the viva — not just a zip file.</p>
      </div>
      <div class="grid g4">
        @for (w of gets; track w.t) {
          <div class="card value-card">
            <span class="icon-badge" [class.cyan]="w.tone === 'cyan'" [class.dark]="w.tone === 'dark'">{{ w.i }}</span>
            <h3>{{ w.t }}</h3>
            <p>{{ w.d }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <section class="section alt" appReveal>
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">How it works</span>
        <h2>From shortlist to submission in three steps</h2>
      </div>
      <div class="grid g3">
        @for (s of steps; track s.t) {
          <div class="card pad">
            <span class="icon-badge dark">{{ s.n }}</span>
            <h3 style="margin-top:14px">{{ s.t }}</h3>
            <p class="muted" style="margin:0;font-size:13.5px;line-height:1.65">{{ s.d }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  @if (popular().length) {
    <section class="section" appReveal>
      <div class="wrap">
        <div class="section-head split">
          <div><span class="eyebrow">Most viewed</span><h2>Popular with students this month</h2></div>
          <a class="link-arrow" routerLink="/projects" [queryParams]="{sort:'popular'}">See the full list</a>
        </div>
        <div class="grid g3">@for (p of popular(); track p.id) {<app-project-card [p]="p"/>}</div>
      </div>
    </section>
  }

  <section class="section tight" appReveal>
    <div class="wrap">
      <div class="cta-band">
        <div>
          <span class="eyebrow" style="color:#7ef2ff">Custom work</span>
          <h2>Need a project built around your idea?</h2>
          <p>Share your topic, team size and deadline. We’ll help you scope it, build it and prepare for the viva.</p>
        </div>
        <a class="btn lg cyan" routerLink="/assistance">Get project assistance</a>
      </div>
    </div>
  </section>
  `,
})
export class Home {
  private api = inject(ApiService);
  private router = inject(Router);
  cats = signal<Category[]>([]);
  latest = signal<ProjectCard[]>([]);
  popular = signal<ProjectCard[]>([]);
  total = signal(0);
  loading = signal(true);
  error = signal(false);
  featured = computed(() => this.latest()[0] ?? this.popular()[0] ?? null);

  steps = [
    { n: '1', t: 'Choose a project', d: 'Browse by domain, compare packages and open the project that matches your skills and deadline.' },
    { n: '2', t: 'Pay securely', d: 'Pay online with Razorpay using UPI, cards or net banking. Prices are always recalculated on the server.' },
    { n: '3', t: 'Download and build', d: 'Your files unlock as soon as the backend confirms payment — then follow the setup guide and viva notes.' },
  ];
  gets = [
    { i: '💻', t: 'Working source code', d: 'Complete, runnable project code with setup instructions.', tone: 'blue' },
    { i: '📄', t: 'Report & abstract', d: 'A structured project report and a free downloadable abstract.', tone: 'cyan' },
    { i: '📽️', t: 'Presentation', d: 'Slide deck and demo notes to walk reviewers through the build.', tone: 'dark' },
    { i: '📦', t: 'Datasets & extras', d: 'Sample datasets, configuration files and supporting material.', tone: 'blue' },
  ];

  constructor() {
    this.api.categories().subscribe({ next: c => this.cats.set(c), error: () => {} });
    this.api.projects({ sort: 'latest', size: 6 }).subscribe({
      next: r => { this.latest.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); },
    });
    this.api.projects({ sort: 'popular', size: 3 }).subscribe({ next: r => this.popular.set(r.items), error: () => {} });
  }

  go(e: Event, q: string) {
    e.preventDefault();
    this.router.navigate(['/projects'], { queryParams: { q: q || null } });
  }
}
