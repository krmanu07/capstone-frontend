import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { youtubeId } from '../../shared/youtube-embed.pipe';

interface CategoryCard {
  name: string;
  icon: string;
  blurb: string;
  gradient: string;
  count: number;
  thumbs: string[];
  topTech: string[];
}

const META: Record<string, { icon: string; blurb: string; gradient: string }> = {
  'Machine Learning':            { icon: '🤖', blurb: 'Prediction models, classifiers and data-driven systems.', gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
  'Computer Vision':             { icon: '👁️', blurb: 'Image and video detection, recognition and analysis.',    gradient: 'linear-gradient(135deg,#0ea5e9,#2563eb)' },
  'Natural Language Processing': { icon: '💬', blurb: 'Text, speech and language understanding projects.',       gradient: 'linear-gradient(135deg,#14b8a6,#0891b2)' },
  'Web Development':             { icon: '🌐', blurb: 'Full-stack web apps with dashboards and databases.',      gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
  'Cyber Security':              { icon: '🔐', blurb: 'Encryption, secure storage and protection systems.',      gradient: 'linear-gradient(135deg,#334155,#0f172a)' },
  'Python Projects':             { icon: '🐍', blurb: 'Beginner-friendly Python applications.',                  gradient: 'linear-gradient(135deg,#22c55e,#15803d)' },
  'IoT':                         { icon: '📡', blurb: 'Sensor and device based smart systems.',                  gradient: 'linear-gradient(135deg,#ec4899,#be185d)' },
};
const FALLBACK = { icon: '📁', blurb: 'Explore projects in this domain.', gradient: 'linear-gradient(135deg,#64748b,#334155)' };

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="wrap">
      <nav class="crumbs"><a routerLink="/">Home</a> / <span>Categories</span></nav>
      <p class="eyebrow">BROWSE THE CATALOGUE</p>
      <h1>Project categories</h1>
      <p class="sub">Choose a domain to see its projects, demo videos and package options.</p>

      <a class="banner" routerLink="/projects">
        <div>
          <strong>Not sure where to start?</strong>
          <span>Browse all {{ total }} projects with demo videos, abstracts and prices.</span>
        </div>
        <span class="banner-btn">Browse all projects →</span>
      </a>

      <div class="grid">
        @for (c of cards; track c.name) {
          <a class="card" [routerLink]="['/projects']" [queryParams]="{ category: c.name }">
            <div class="cover" [style.background]="c.gradient">
              <span class="icon">{{ c.icon }}</span>
              <span class="count">{{ c.count }} {{ c.count === 1 ? 'project' : 'projects' }}</span>
            </div>

            <div class="body">
              <h3>{{ c.name }}</h3>
              <p>{{ c.blurb }}</p>

              <div class="tags">
                @for (t of c.topTech; track t) { <span class="tag">{{ t }}</span> }
              </div>

              <div class="foot">
                <div class="thumbs-row">
                  @for (t of c.thumbs; track t) { <img [src]="t" alt="" loading="lazy" /> }
                  @if (c.count > c.thumbs.length) {
                    <span class="more">+{{ c.count - c.thumbs.length }}</span>
                  }
                </div>
                <span class="go">View projects →</span>
              </div>
            </div>
          </a>
        }
      </div>
    </section>
  `,
  styles: [`
    .wrap { max-width: 1250px; margin: 0 auto; padding: 36px 24px 70px; }
    .crumbs { font-size: 14px; color: #94a3b8; margin-bottom: 24px; }
    .crumbs a { color: #0f172a; text-decoration: none; font-weight: 600; }
    .eyebrow { color: #2563eb; font-weight: 700; letter-spacing: .12em; font-size: 13px; margin: 0; }
    h1 { font-size: 48px; margin: 8px 0; }
    .sub { color: #64748b; margin: 0 0 28px; }

    .banner { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
              padding: 18px 22px; margin-bottom: 28px; border-radius: 16px; text-decoration: none;
              background: #eff6ff; border: 1px solid #bfdbfe; color: #0f172a; transition: .2s; }
    .banner:hover { box-shadow: 0 10px 28px rgba(37,99,235,.14); }
    .banner div { display: flex; flex-direction: column; gap: 2px; }
    .banner span { color: #475569; font-size: 14px; }
    .banner-btn { background: #2563eb; color: #fff !important; font-weight: 700; padding: 10px 18px;
                  border-radius: 10px; font-size: 14px; }

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; }
    .card { display: flex; flex-direction: column; background: #fff; border: 1px solid #e2e8f0;
            border-radius: 18px; overflow: hidden; text-decoration: none; color: inherit; transition: .2s; }
    .card:hover { transform: translateY(-5px); box-shadow: 0 16px 38px rgba(15,23,42,.14); }

    .cover { position: relative; height: 110px; display: grid; place-items: center; overflow: hidden; }
    .cover::after { content: ''; position: absolute; width: 160px; height: 160px; border-radius: 50%;
                    background: rgba(255,255,255,.12); right: -40px; top: -50px; }
    .icon { font-size: 46px; filter: drop-shadow(0 4px 10px rgba(0,0,0,.25)); position: relative; z-index: 1; }
    .count { position: absolute; left: 14px; top: 12px; z-index: 1; font-size: 12px; font-weight: 700;
             color: #0f172a; background: rgba(255,255,255,.95); padding: 4px 10px; border-radius: 999px; }

    .body { display: flex; flex-direction: column; gap: 8px; padding: 16px 18px 18px; flex: 1; }
    h3 { margin: 0; font-size: 19px; }
    p { margin: 0; color: #64748b; font-size: 14px; line-height: 1.5; min-height: 42px; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; min-height: 62px; align-content: flex-start; }
    .tag { font-size: 12px; background: #f1f5f9; color: #334155; padding: 3px 8px; border-radius: 6px;
           max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .foot { display: flex; justify-content: space-between; align-items: center; margin-top: auto;
            padding-top: 14px; border-top: 1px solid #f1f5f9; }
    .thumbs-row { display: flex; flex-direction: row; align-items: center; flex-wrap: nowrap; }
    .thumbs-row img { width: 34px; height: 34px; flex: 0 0 34px; border-radius: 50%; object-fit: cover;
                      border: 2px solid #fff; margin-left: -10px; background: #0f172a;
                      box-shadow: 0 2px 6px rgba(15,23,42,.18); }
    .thumbs-row img:first-child { margin-left: 0; }
    .thumbs-row .more { width: 34px; height: 34px; flex: 0 0 34px; border-radius: 50%; margin-left: -10px;
                        display: grid; place-items: center; font-size: 11px; font-weight: 700;
                        background: #eff6ff; color: #1d4ed8; border: 2px solid #fff; }
    .go { color: #2563eb; font-weight: 700; font-size: 13px; }
  `],
})
export class Categories {
  private service = inject(ProjectService);
  private all = this.service.getAll();
  total = this.all.length;

  cards: CategoryCard[] = this.service.categories()
    .map(name => {
      const list = this.all
        .filter(p => p.category === name)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

      // most common technologies in this category
      const freq = new Map<string, number>();
      list.forEach(p => p.techStack.forEach(t => freq.set(t, (freq.get(t) ?? 0) + 1)));
      const topTech = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);

      const m = META[name] ?? FALLBACK;
      return {
        name,
        icon: m.icon,
        blurb: m.blurb,
        gradient: m.gradient,
        count: list.length,
        thumbs: list.slice(0, 3).map(p => `https://i.ytimg.com/vi/${youtubeId(p.youtubeUrl)}/default.jpg`),
        topTech,
      };
    })
    .sort((a, b) => b.count - a.count);
}