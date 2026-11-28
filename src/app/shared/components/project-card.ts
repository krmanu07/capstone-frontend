import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCard } from '../../core/models';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
  <article class="pc">
    <a class="thumb" [routerLink]="['/projects', p().slug]" [attr.aria-label]="'View ' + p().title">
      @if (p().thumbnail_url) {
        <img [src]="p().thumbnail_url" [alt]="p().title" loading="lazy"/>
      } @else {
        <span class="fallback">{{ p().category }}</span>
      }
      <span class="cat">{{ p().category }}</span>
      @if (p().is_free) {<span class="free">Free</span>}
    </a>

    <div class="body">
      <h3><a [routerLink]="['/projects', p().slug]">{{ p().title }}</a></h3>
      <p class="desc">{{ p().short_description }}</p>

      <div class="tags">
        @for (t of p().technologies.slice(0, 3); track t) {<span class="tag">{{ t }}</span>}
      </div>

      <div class="signals">
        @if (p().has_demo) {<span>▶ Demo video</span>}
        @if (p().has_abstract) {<span>📄 Free abstract</span>}
        <span>◆ {{ p().difficulty }}</span>
      </div>

      <div class="foot">
        <div class="price">
          {{ p().is_free ? 'Free' : '₹' + p().from_price }}
          <small>{{ p().is_free ? 'Open access' : 'One-time payment' }}</small>
        </div>
        <a class="go" [routerLink]="['/projects', p().slug]" [attr.aria-label]="'Open ' + p().title">→</a>
      </div>
    </div>
  </article>
  `,
})
export class ProjectCardComponent { p = input.required<ProjectCard>(); }
