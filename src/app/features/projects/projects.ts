import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Category, ProjectCard } from '../../core/models';
import { ProjectCardComponent } from '../../shared/components/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent, RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>{{ abstractsOnly ? 'Free abstracts' : 'Projects' }}</span></div>
      <div class="head-row">
        <div>
          <span class="eyebrow">{{ abstractsOnly ? 'Free resources' : 'Project catalogue' }}</span>
          <h1>{{ abstractsOnly ? 'Free project abstracts' : 'Explore projects' }}</h1>
          <p class="lead">{{ abstractsOnly ? 'Download abstracts without creating an account. Every abstract is a real PDF from the catalogue.' : 'Filter by domain, technology or demo availability, then open a project to compare packages and files.' }}</p>
        </div>
        @if (!loading()) {<div class="stat"><strong>{{ total() }}</strong><small>{{ abstractsOnly ? 'matching projects' : 'projects available' }}</small></div>}
      </div>
    </div>

    <div class="filters">
      <div class="search-field">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input #q [value]="f()['q'] || ''" placeholder="Search title or technology" (keyup.enter)="set({q:q.value})" aria-label="Search projects"/>
      </div>

      <select (change)="set({category:$any($event.target).value})" aria-label="Category">
        <option value="">All categories</option>
        @for (c of cats(); track c.id) {<option [value]="c.slug" [selected]="f()['category']===c.slug">{{ c.name }}</option>}
      </select>

      <select (change)="set({sort:$any($event.target).value})" aria-label="Sort projects">
        <option value="latest">Latest first</option>
        <option value="popular" [selected]="f()['sort']==='popular'">Most viewed</option>
        <option value="title" [selected]="f()['sort']==='title'">Title A–Z</option>
      </select>

      <label class="chk">
        <input type="checkbox" [checked]="!!f()['has_demo']" (change)="set({has_demo:$any($event.target).checked?'true':''})"/>
        Has demo
      </label>

      <button class="btn" (click)="set({q:q.value})">Apply</button>
    </div>

    @if (activeFilters().length) {
      <div class="active-filters">
        @for (a of activeFilters(); track a.key) {
          <span class="chip on">{{ a.label }} <button (click)="remove(a.key)" [attr.aria-label]="'Remove ' + a.label">✕</button></span>
        }
        <button class="chip" (click)="clear()">Clear all</button>
      </div>
    }

    @if (loading()) {
      <div class="grid g3">@for (i of [1,2,3,4,5,6]; track i) {<div class="skeleton" style="height:360px"></div>}</div>
    } @else if (error()) {
      <div class="notice">Could not load projects. <button class="btn sm" style="margin-left:8px" (click)="load()">Retry</button></div>
    } @else if (!items().length) {
      <div class="empty"><span class="icon-badge">🔍</span><h3>No projects found</h3><p>Try a different search term or clear the filters.</p><button class="btn ghost sm" style="margin-top:12px" (click)="clear()">Clear filters</button></div>
    } @else {
      <div class="results-bar">
        <span>Showing <b>{{ items().length }}</b> of <b>{{ total() }}</b> project{{ total() === 1 ? '' : 's' }}{{ abstractsOnly ? ' with a free abstract' : '' }}</span>
        <span class="muted">Page {{ page() }} of {{ pages() }}</span>
      </div>
      <div class="grid g3">@for (p of items(); track p.id) {<app-project-card [p]="p"/>}</div>
      <div class="pager">
        <button class="btn ghost sm" [disabled]="page()<=1" (click)="go(page()-1)">← Previous</button>
        <span>Page {{ page() }} of {{ pages() }}</span>
        <button class="btn ghost sm" [disabled]="page()>=pages()" (click)="go(page()+1)">Next →</button>
      </div>
    }
  </div>
  `,
})
export class Projects {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  abstractsOnly = !!this.route.snapshot.data['abstracts'];
  cats = signal<Category[]>([]);
  items = signal<ProjectCard[]>([]);
  total = signal(0);
  page = signal(1);
  pages = signal(1);
  loading = signal(true);
  error = signal(false);
  f = signal<Record<string, string>>({});

  activeFilters = computed(() => {
    const f = this.f();
    const out: { key: string; label: string }[] = [];
    if (f['q']) out.push({ key: 'q', label: `“${f['q']}”` });
    if (f['category']) {
      const name = this.cats().find(c => c.slug === f['category'])?.name ?? f['category'];
      out.push({ key: 'category', label: name });
    }
    if (f['sort'] && f['sort'] !== 'latest') out.push({ key: 'sort', label: f['sort'] === 'popular' ? 'Most viewed' : 'Title A–Z' });
    if (f['has_demo'] === 'true') out.push({ key: 'has_demo', label: 'Has demo' });
    return out;
  });

  constructor() {
    this.api.categories().subscribe({ next: c => this.cats.set(c), error: () => {} });
    this.route.queryParams.subscribe(p => {
      this.f.set(p);
      this.page.set(+(p['page'] || 1));
      this.load();
    });
  }

  set(patch: Record<string, string>) {
    this.router.navigate([], { queryParams: { ...this.f(), ...patch, page: null }, queryParamsHandling: 'merge' });
  }
  remove(key: string) { this.set({ [key]: '' }); }
  clear() { this.router.navigate([], { queryParams: {} }); }
  go(n: number) { this.router.navigate([], { queryParams: { page: n }, queryParamsHandling: 'merge' }); }

  load() {
    this.loading.set(true);
    this.error.set(false);
    const f = this.f();
    this.api.projects({
      q: f['q'], category: f['category'], sort: f['sort'],
      has_demo: f['has_demo'] === 'true', page: this.page(), size: 12,
    }).subscribe({
      next: r => {
        this.items.set(this.abstractsOnly ? r.items.filter(i => i.has_abstract) : r.items);
        this.total.set(this.abstractsOnly ? this.items().length : r.total);
        this.pages.set(Math.max(1, Math.ceil((this.abstractsOnly ? this.items().length : r.total) / r.size)));
        this.loading.set(false);
      },
      error: () => { this.error.set(true); this.loading.set(false); },
    });
  }
}
