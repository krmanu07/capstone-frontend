import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
  <footer class="site-footer">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a routerLink="/" class="brand" aria-label="Capstone Project home">
          <span class="mark">
            <svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 6 5 13l15 7 15-7z" fill="#16C8D8"/>
              <path d="M11 17v7c0 2.6 4 4.8 9 4.8s9-2.2 9-4.8v-7l-9 4.2z" fill="#5B84FF"/>
              <circle cx="34" cy="15" r="1.8" fill="#16C8D8"/>
              <path d="M34 15v9" stroke="#16C8D8" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </span>
          <span>Capstone<b>Project</b></span>
        </a>
        <p>Discover, build and present final-year engineering projects with free abstracts, demo videos and verified downloads.</p>
        <div class="foot-social">
          <a routerLink="/projects" title="Browse projects" aria-label="Browse projects">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          </a>
          <a routerLink="/abstracts" title="Free abstracts" aria-label="Free abstracts">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h6"/></svg>
          </a>
          <a routerLink="/assistance" title="Project assistance" aria-label="Project assistance">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>
          </a>
        </div>
      </div>

      <div>
        <h4>Explore</h4>
        <a class="foot-link" routerLink="/projects">All projects</a>
        <a class="foot-link" routerLink="/categories">Categories</a>
        <a class="foot-link" routerLink="/abstracts">Free abstracts</a>
        <a class="foot-link" routerLink="/assistance">Project assistance</a>
      </div>

      <div>
        <h4>Company</h4>
        <a class="foot-link" routerLink="/about">About us</a>
        <a class="foot-link" routerLink="/faq">FAQ</a>
        <a class="foot-link" routerLink="/contact">Contact</a>
        <a class="foot-link" routerLink="/account">My account</a>
      </div>

      <div class="foot-card">
        <strong>Not sure which project fits?</strong>
        <p>Tell us your domain, team size and deadline. We’ll point you to the right starting point.</p>
        <a class="btn sm cyan" routerLink="/contact">Talk to us →</a>
      </div>
    </div>

    <div class="wrap foot-bottom">
      <span>© {{ y }} Capstone Project. All rights reserved.</span>
      <div class="sep">
        <span>Secure payments by Razorpay</span>
        <span>Built for final-year students</span>
      </div>
    </div>
  </footer>
  `,
})
export class Footer { y = new Date().getFullYear(); }
