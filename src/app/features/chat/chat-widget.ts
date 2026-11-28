import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chat-widget',
  template: `
  @if (open()) {
    <div class="chat-panel" role="dialog" aria-label="Capstone assistant">
      <div class="chat-top">
        <div><b>Capstone assistant</b><small>Project help · demo mode</small></div>
        <button (click)="open.set(false)" aria-label="Close chat">✕</button>
      </div>
      <div class="chat-body">
        <div class="chat-bot">
          Hi! Live AI chat isn’t connected to the backend yet (there’s no <code>/chat</code> or WebSocket endpoint). These shortcuts use the real catalogue, though:
        </div>
        @for (s of sug; track s.t) {
          <button class="chat-chip" (click)="go(s)">{{ s.t }} →</button>
        }
      </div>
      <div class="chat-note">Live chat requires a backend chat endpoint.</div>
    </div>
  }
  <button class="chat-fab" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-label="Ask Capstone AI" title="Ask Capstone AI">
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/>
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>
    </svg>
    <span class="live"></span>
  </button>
  `,
})
export class ChatWidget {
  private router = inject(Router);
  open = signal(false);
  sug = [
    { t: 'Find AI & ML projects', q: { q: 'AI' }, p: '/projects' },
    { t: 'Show free abstracts', q: {}, p: '/abstracts' },
    { t: 'Browse IoT projects', q: { q: 'IoT' }, p: '/projects' },
    { t: 'How do downloads work?', q: {}, p: '/faq' },
    { t: 'Talk to support', q: {}, p: '/contact' },
  ];
  go(s: { p: string; q: object }) {
    this.open.set(false);
    this.router.navigate([s.p], { queryParams: s.q });
  }
}
