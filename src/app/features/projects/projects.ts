import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { Project } from '../../core/models/project.model';
import { YoutubeEmbedPipe, youtubeId } from '../../shared/youtube-embed.pipe';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe, YoutubeEmbedPipe],
  template: `
    <section class="wrap">
      <header class="head">
        <div>
          <p class="eyebrow">PROJECT CATALOGUE</p>
          <h1>Explore projects</h1>
          <p class="sub">Watch the demo, read the abstract and check the tech stack before you buy.</p>
        </div>
        <div class="count"><strong>{{ filtered().length }}</strong> projects available</div>
      </header>

      <div class="layout">
        <!-- LEFT: filters -->
        <aside class="side">
          <input class="search" type="text" placeholder="Search title or technology"
                 [ngModel]="search()" (ngModelChange)="setSearch($event)" />

          <h4>Category</h4>
          <button class="cat" [class.on]="category() === ''" (click)="setCategory('')">
            All <span>{{ all.length }}</span>
          </button>
          @for (c of categoryCounts; track c.name) {
            <button class="cat" [class.on]="category() === c.name" (click)="setCategory(c.name)">
              {{ c.name }} <span>{{ c.count }}</span>
            </button>
          }

          <h4>Sort by</h4>
          <select [ngModel]="sort()" (ngModelChange)="setSort($event)">
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>

          <label class="demo">
            <input type="checkbox" [ngModel]="onlyDemo()" (ngModelChange)="setDemo($event)" />
            Has demo video
          </label>
        </aside>

        <!-- RIGHT: grid -->
        <div class="main">
          @if (filtered().length === 0) {
            <p class="empty">No projects match your filters.</p>
          }

          <div class="grid">
            @for (p of visible(); track p.id) {
              <article class="card" (mouseenter)="hoverStart(p.id)" (mouseleave)="hoverEnd()">
                <div class="thumb" (click)="open(p)">
                  <img [src]="thumb(p)" [alt]="p.title" loading="lazy" />
                  @if (hovered() === p.id && p.hasDemo) {
                    <iframe [src]="p.youtubeUrl | youtubeEmbed:'preview'" title="Preview"
                            allow="autoplay; encrypted-media"></iframe>
                  }
                  <span class="play">▶</span>
                  <span class="badge">{{ p.category }}</span>
                </div>

                <div class="body">
                  <a class="title" [routerLink]="['/projects', p.id]">{{ p.title }}</a>
                  <div class="tags">
                    @for (t of p.techStack.slice(0, 3); track t) { <span class="tag">{{ t }}</span> }
                    @if (p.techStack.length > 3) { <span class="tag more">+{{ p.techStack.length - 3 }}</span> }
                  </div>
                  <div class="foot">
                    <span class="price">{{ p.price | currency:'INR':'symbol':'1.0-0' }}</span>
                    <a class="view" [routerLink]="['/projects', p.id]">View details →</a>
                  </div>
                </div>
              </article>
            }
          </div>

          @if (visible().length < filtered().length) {
            <div class="more">
              <button (click)="showMore()">
                Load more ({{ filtered().length - visible().length }} left)
              </button>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- QUICK VIEW POPUP -->
    @if (selected(); as p) {
      <div class="overlay" (click)="close()">
        <div class="modal" (click)="$event.stopPropagation()">
          <button class="x" (click)="close()" aria-label="Close">✕</button>
          <div class="video">
            <iframe [src]="p.youtubeUrl | youtubeEmbed" title="Project video" allowfullscreen
                    allow="autoplay; encrypted-media; picture-in-picture"></iframe>
          </div>
          <div class="info">
            <span class="badge static">{{ p.category }}</span>
            <h2>{{ p.title }}</h2>
            <p>{{ p.abstract }}</p>
            <div class="tags">
              @for (t of p.techStack; track t) { <span class="tag">{{ t }}</span> }
            </div>
            <div class="foot">
              <span class="price">{{ p.price | currency:'INR':'symbol':'1.0-0' }}</span>
              <a class="btn" [routerLink]="['/projects', p.id]" (click)="close()">
                View full details &amp; buy
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .wrap { max-width: 1600px; margin: 0 auto; padding: 40px 32px 60px; }
    .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; }
    .eyebrow { color: #2563eb; font-weight: 700; letter-spacing: .12em; font-size: 13px; margin: 0; }
    h1 { font-size: 48px; margin: 8px 0; }
    .sub { color: #64748b; margin: 0; }
    .count { color: #64748b; text-align: right; }
    .count strong { display: block; font-size: 30px; color: #0f172a; }

    .layout { display: grid; grid-template-columns: 260px 1fr; gap: 28px; margin-top: 28px; align-items: start; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } .side { position: static; } }

    .side { position: sticky; top: 90px; background: #fff; border: 1px solid #e2e8f0;
            border-radius: 16px; padding: 18px; }
    .side h4 { margin: 18px 0 8px; font-size: 12px; letter-spacing: .08em; color: #64748b; text-transform: uppercase; }
    .search, select { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 10px; }
    .cat { display: flex; justify-content: space-between; width: 100%; background: none; border: 0;
           padding: 8px 10px; border-radius: 8px; cursor: pointer; font-size: 14px; color: #334155; text-align: left; }
    .cat span { color: #94a3b8; font-size: 12px; }
    .cat:hover { background: #f1f5f9; }
    .cat.on { background: #eff6ff; color: #1d4ed8; font-weight: 600; }
    .demo { display: flex; align-items: center; gap: 8px; margin-top: 16px; font-size: 14px; }

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 22px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;
            display: flex; flex-direction: column; transition: .2s; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 14px 34px rgba(37,99,235,.16); }

    .thumb { position: relative; aspect-ratio: 16 / 9; background: #0f172a; cursor: pointer; overflow: hidden; }
    .thumb img, .thumb iframe { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
    .thumb iframe { pointer-events: none; transform: scale(1.35); }
    .play { position: absolute; right: 12px; bottom: 12px; width: 38px; height: 38px; border-radius: 50%;
            background: rgba(37,99,235,.92); color: #fff; display: grid; place-items: center; font-size: 14px; }
    .badge { position: absolute; left: 12px; top: 12px; font-size: 12px; font-weight: 600; color: #1d4ed8;
             background: rgba(255,255,255,.95); padding: 4px 10px; border-radius: 999px; }
    .badge.static { position: static; display: inline-block; background: #eff6ff; }

    .body { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .title { font-weight: 700; font-size: 16px; line-height: 1.35; color: #0f172a; text-decoration: none;
             display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .title:hover { color: #2563eb; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; }
    .tag { font-size: 12px; background: #f1f5f9; color: #334155; padding: 3px 8px; border-radius: 6px; }
    .tag.more { color: #64748b; }
    .foot { display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: 6px; }
    .price { font-size: 20px; font-weight: 800; color: #0f172a; }
    .view { font-size: 13px; color: #2563eb; text-decoration: none; font-weight: 600; }

    .more { text-align: center; margin-top: 30px; }
    .more button { padding: 12px 28px; border-radius: 10px; border: 1px solid #2563eb; background: #fff;
                   color: #2563eb; font-weight: 700; cursor: pointer; }
    .empty { text-align: center; color: #64748b; padding: 40px; }

    .overlay { position: fixed; inset: 0; background: rgba(15,23,42,.7); display: grid; place-items: center;
               z-index: 1000; padding: 20px; }
    .modal { position: relative; width: min(1000px, 100%); max-height: 92vh; overflow: auto; background: #fff;
             border-radius: 18px; }
    .x { position: absolute; right: 12px; top: 12px; z-index: 2; width: 34px; height: 34px; border-radius: 50%;
         border: 0; background: rgba(15,23,42,.75); color: #fff; cursor: pointer; }
    .video { position: relative; aspect-ratio: 16 / 9; background: #000; }
    .video iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
    .info { padding: 22px 26px 26px; }
    .info h2 { margin: 10px 0; }
    .info p { color: #475569; line-height: 1.7; }
    .btn { background: #2563eb; color: #fff; padding: 12px 20px; border-radius: 10px; text-decoration: none; font-weight: 700; }
  `],
})
export class Projects {
  private service = inject(ProjectService);
  all = this.service.getAll();

  categoryCounts = this.service.categories().map(name => ({
    name,
    count: this.all.filter(p => p.category === name).length,
  }));

  search = signal('');
  category = signal('');
  sort = signal('latest');
  onlyDemo = signal(false);
  pageSize = 12;
  limit = signal(this.pageSize);

  hovered = signal<string | null>(null);
  selected = signal<Project | null>(null);
  private hoverTimer: any;

  filtered = computed(() => {
    const q = this.search().toLowerCase().trim();
    const list = this.all.filter(p =>
      (!q || p.title.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))) &&
      (!this.category() || p.category === this.category()) &&
      (!this.onlyDemo() || p.hasDemo)
    );
    const s = this.sort();
    return [...list].sort((a, b) =>
      s === 'title' ? a.title.localeCompare(b.title)
      : s === 'oldest' ? a.createdAt.localeCompare(b.createdAt)
      : s === 'low' ? a.price - b.price
      : s === 'high' ? b.price - a.price
      : b.createdAt.localeCompare(a.createdAt));
  });

  visible = computed(() => this.filtered().slice(0, this.limit()));

  thumb(p: Project) { return `https://i.ytimg.com/vi/${youtubeId(p.youtubeUrl)}/hqdefault.jpg`; }

  setSearch(v: string)   { this.search.set(v);   this.limit.set(this.pageSize); }
  setCategory(v: string) { this.category.set(v); this.limit.set(this.pageSize); }
  setSort(v: string)     { this.sort.set(v);     this.limit.set(this.pageSize); }
  setDemo(v: boolean)    { this.onlyDemo.set(v); this.limit.set(this.pageSize); }
  showMore() { this.limit.update(n => n + this.pageSize); }

  hoverStart(id: string) {
    clearTimeout(this.hoverTimer);
    this.hoverTimer = setTimeout(() => this.hovered.set(id), 500); // only after resting 0.5s
  }
  hoverEnd() { clearTimeout(this.hoverTimer); this.hovered.set(null); }

  open(p: Project) { this.hovered.set(null); this.selected.set(p); }
  close() { this.selected.set(null); }

  @HostListener('document:keydown.escape')
  onEsc() { this.close(); }
}