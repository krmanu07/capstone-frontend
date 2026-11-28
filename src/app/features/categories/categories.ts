import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { Category } from '../../core/models';

@Component({
  selector: 'app-categories',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>Categories</span></div>
      <span class="eyebrow">Browse the catalogue</span>
      <h1>Project categories</h1>
      <p class="lead">Choose a domain to see its projects, abstracts and package options.</p>
    </div>

    <div class="section" style="padding-top:26px">
      @if (cats() === null) {
        <div class="grid g3">@for (i of [1,2,3,4,5,6]; track i) {<div class="skeleton" style="height:82px"></div>}</div>
      } @else if (!cats()!.length) {
        <div class="empty"><span class="icon-badge">🗂️</span><h3>No categories yet</h3><p>Run the backend bootstrap script to create the default domains.</p></div>
      } @else {
        <div class="grid g3">
          @for (c of cats(); track c.id) {
            <a class="cat-tile" [routerLink]="['/projects']" [queryParams]="{category:c.slug}">
              <span class="icon-badge">{{ c.icon }}</span>
              <span><b>{{ c.name }}</b><small>View projects →</small></span>
              <span class="arrow">→</span>
            </a>
          }
        </div>
      }
    </div>
  </div>
  `,
})
export class Categories {
  cats = signal<Category[] | null>(null);
  constructor() {
    inject(ApiService).categories().subscribe({
      next: c => this.cats.set(c),
      error: () => this.cats.set([]),
    });
  }
}
