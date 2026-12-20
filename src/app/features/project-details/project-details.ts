import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProjectService } from '../../core/services/project.service';
import { CartService } from '../../core/cart.service';
import { YoutubeEmbedPipe } from '../../shared/youtube-embed.pipe';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [RouterLink, YoutubeEmbedPipe, CurrencyPipe],
  template: `
    <section class="wrap">
      <a routerLink="/projects" class="back">← Back to projects</a>

      @if (project) {
        <div class="layout">
          <div class="main">
            <span class="badge">{{ project.category }}</span>
            <h1>{{ project.title }}</h1>

            <div class="video">
              <iframe [src]="project.youtubeUrl | youtubeEmbed" title="Project video"
                      allowfullscreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"></iframe>
            </div>

            <h2>Abstract</h2>
            <p>{{ project.abstract }}</p>

            <h2>Key features</h2>
            <ul>
              @for (f of project.features; track f) { <li>{{ f }}</li> }
            </ul>

            <h2>Tech stack</h2>
            <div class="tags">
              @for (t of project.techStack; track t) { <span class="tag">{{ t }}</span> }
            </div>
          </div>

          <aside class="buy">
            <div class="price">{{ project.price | currency:'INR':'symbol':'1.0-0' }}</div>
            <h3>What you get</h3>
            <ul class="inc">
              @for (i of project.includes; track i) { <li>✓ {{ i }}</li> }
            </ul>

            <button class="btn ghost" (click)="addToCart()">Add to cart</button>
            <button class="btn" (click)="placeOrder()">Place order</button>

            @if (added()) {
              <p class="ok">Added to cart. <a routerLink="/cart">View cart</a></p>
            }
          </aside>
        </div>
      } @else {
        <h2>Project not found</h2>
      }
    </section>
  `,
  styles: [`
    .wrap { max-width: 1150px; margin: 0 auto; padding: 40px 16px; }
    .back { color: #2563eb; text-decoration: none; display: inline-block; margin-bottom: 16px; }
    .layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: start; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
    .badge { font-size: 12px; color: #2563eb; background: #eff6ff; padding: 4px 10px; border-radius: 999px; }
    h1 { font-size: 34px; margin: 12px 0 20px; }
    .video { position: relative; padding-top: 56.25%; border-radius: 16px; overflow: hidden; background: #000; }
    .video iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
    h2 { margin-top: 28px; }
    p, li { color: #475569; line-height: 1.7; }
    .tags { display: flex; gap: 8px; flex-wrap: wrap; }
    .tag { background: #eff6ff; color: #1d4ed8; padding: 6px 12px; border-radius: 8px; font-size: 14px; }
    .buy { position: sticky; top: 90px; background: #fff; border: 1px solid #e2e8f0;
           border-radius: 16px; padding: 24px; box-shadow: 0 10px 30px rgba(15,23,42,.06); }
    .price { font-size: 34px; font-weight: 800; color: #0f172a; }
    .buy h3 { margin: 16px 0 8px; font-size: 15px; }
    .inc { list-style: none; padding: 0; margin: 0 0 20px; }
    .btn { width: 100%; padding: 12px; border: 0; border-radius: 10px; background: #2563eb;
           color: #fff; font-weight: 700; cursor: pointer; margin-top: 10px; }
    .btn.ghost { background: #fff; color: #2563eb; border: 1px solid #2563eb; }
    .ok { color: #16a34a; font-size: 14px; margin-top: 12px; }
  `],
})
export class ProjectDetails {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ProjectService);
  private cart = inject(CartService);

  project = this.service.getById(this.route.snapshot.paramMap.get('slug') ?? '');
  added = signal(false);

  addToCart() {
    if (!this.project) return;
    // ⚠️ adjust this call to match your CartService (see step 4)
    this.cart.add({
      id: this.project.id,
      title: this.project.title,
      price: this.project.price,
    } as any);
    this.added.set(true);
  }

  placeOrder() {
    this.addToCart();
    this.router.navigate(['/checkout']);
  }
}