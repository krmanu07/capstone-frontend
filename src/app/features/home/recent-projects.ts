import { Component, ElementRef, OnDestroy, AfterViewInit, ViewChild, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { Project } from '../../core/models/project.model';
import { youtubeId } from '../../shared/youtube-embed.pipe';

@Component({
  selector: 'app-recent-projects',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="carousel" (mouseenter)="paused = true" (mouseleave)="paused = false"
         (focusin)="paused = true" (focusout)="paused = false">
      <button class="nav prev" (click)="step(-1)" aria-label="Previous">‹</button>

      <div class="track" #track>
        @for (p of recent; track p.id) {
          <a class="card" [routerLink]="['/projects', p.id]">
            <div class="thumb">
              <img [src]="thumb(p)" [alt]="p.title" loading="lazy" />
              <span class="play">▶</span>
              <span class="badge">{{ p.category }}</span>
            </div>
            <div class="body">
              <h3>{{ p.title }}</h3>
              <div class="tags">
                @for (t of p.techStack.slice(0, 3); track t) { <span class="tag">{{ t }}</span> }
              </div>
              <div class="foot">
                <span class="price">{{ p.price | currency:'INR':'symbol':'1.0-0' }}</span>
                <span class="view">View details →</span>
              </div>
            </div>
          </a>
        }
      </div>

      <button class="nav next" (click)="step(1)" aria-label="Next">›</button>
    </div>
  `,
  styles: [`
    .carousel { position: relative; margin-top: 24px; }
    .track { display: flex; gap: 22px; overflow-x: auto; scroll-snap-type: x mandatory;
             scrollbar-width: none; padding: 6px 2px 14px; }
    .track::-webkit-scrollbar { display: none; }

    .card { flex: 0 0 calc((100% - 66px) / 4); scroll-snap-align: start; display: flex; flex-direction: column;
            background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;
            text-decoration: none; color: inherit; transition: .2s; }
    @media (max-width: 1100px) { .card { flex-basis: calc((100% - 22px) / 2); } }
    @media (max-width: 640px)  { .card { flex-basis: 85%; } }
    .card:hover { transform: translateY(-4px); box-shadow: 0 14px 34px rgba(37,99,235,.16); }

    .thumb { position: relative; aspect-ratio: 16 / 9; background: #0f172a; }
    .thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .play { position: absolute; right: 12px; bottom: 12px; width: 36px; height: 36px; border-radius: 50%;
            background: rgba(37,99,235,.92); color: #fff; display: grid; place-items: center; font-size: 13px; }
    .badge { position: absolute; left: 12px; top: 12px; font-size: 12px; font-weight: 600; color: #1d4ed8;
             background: rgba(255,255,255,.95); padding: 4px 10px; border-radius: 999px; }

    .body { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    h3 { margin: 0; font-size: 16px; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2;
         -webkit-box-orient: vertical; overflow: hidden; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; }
    .tag { font-size: 12px; background: #f1f5f9; color: #334155; padding: 3px 8px; border-radius: 6px; }
    .foot { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
    .price { font-size: 19px; font-weight: 800; color: #0f172a; }
    .view { font-size: 13px; color: #2563eb; font-weight: 600; }

    .nav { position: absolute; top: 38%; z-index: 2; width: 42px; height: 42px; border-radius: 50%;
           border: 1px solid #e2e8f0; background: #fff; color: #0f172a; font-size: 24px; line-height: 1;
           cursor: pointer; box-shadow: 0 6px 18px rgba(15,23,42,.15); opacity: 0; transition: .2s; }
    .carousel:hover .nav { opacity: 1; }
    .nav:hover { background: #2563eb; color: #fff; }
    .prev { left: -14px; } .next { right: -14px; }
    @media (hover: none) { .nav { display: none; } }
  `],
})
export class RecentProjects implements AfterViewInit, OnDestroy {
  private service = inject(ProjectService);
  @ViewChild('track') track!: ElementRef<HTMLDivElement>;

  paused = false;
  private timer: any;

  // newest 8 projects, the carousel moves through them
  recent: Project[] = [...this.service.getAll()]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);

  thumb(p: Project) {
    return `https://i.ytimg.com/vi/${youtubeId(p.youtubeUrl)}/hqdefault.jpg`;
  }

  ngAfterViewInit() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = setInterval(() => { if (!this.paused) this.step(1); }, 3000);
  }

  ngOnDestroy() { clearInterval(this.timer); }

  step(dir: 1 | -1) {
    const el = this.track.nativeElement;
    const card = el.querySelector('.card') as HTMLElement;
    const amount = card.offsetWidth + 22; // card width + gap
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;

    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir === -1 && el.scrollLeft <= 5) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  }
}