import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-assistance',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>Assistance</span></div>
      <span class="eyebrow">Custom help</span>
      <h1>Project assistance</h1>
      <p class="lead">Expert help from idea to viva: scoping, implementation, documentation and presentation coaching.</p>
    </div>

    <div class="grid g2" style="margin-top:24px;align-items:start">
      <div class="card pad">
        <h3>How assistance works</h3>
        <div class="stack" style="margin-top:14px">
          @for (s of process; track s.t; let i = $index) {
            <div class="row" style="align-items:flex-start;gap:12px">
              <span class="icon-badge dark" style="width:34px;height:34px;font-size:13px;border-radius:9px">{{ i + 1 }}</span>
              <div><b style="display:block;font-size:13.5px">{{ s.t }}</b><small class="muted">{{ s.d }}</small></div>
            </div>
          }
        </div>
        <div class="notice info" style="margin-top:18px">
          The request form can’t submit yet — the backend has no <code>POST /requests</code> or <code>/enquiries</code> endpoint. <a routerLink="/contact">See contact options</a> to start a conversation.
        </div>
      </div>

      <div class="card pad">
        <h3>What we can help with</h3>
        <p class="muted small">Pick a starting point — we’ll tailor the scope to your deadline and team.</p>
        <div class="assist-grid" style="margin-top:14px">
          @for (s of services; track s) {
            <div class="assist-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>
              {{ s }}
            </div>
          }
        </div>
      </div>
    </div>

    <section class="section tight" style="padding-top:34px">
      <div class="cta-band">
        <div>
          <span class="eyebrow" style="color:#7ef2ff">Ready to start?</span>
          <h2>Tell us about your project.</h2>
          <p>Share your topic, team size and deadline. We’ll reply with a realistic scope and next steps.</p>
        </div>
        <a class="btn lg cyan" routerLink="/contact">Contact the team</a>
      </div>
    </section>
  </div>
  `,
})
export class Assistance {
  process = [
    { t: 'Share the brief', d: 'Topic, domain, team size and deadline.' },
    { t: 'Scope the work', d: 'We agree on deliverables, milestones and what “done” means.' },
    { t: 'Build together', d: 'Regular check-ins, code walkthroughs and documentation as we go.' },
    { t: 'Prepare for the viva', d: 'Demo script, likely questions and a clear explanation of design choices.' },
  ];
  services = [
    'Custom final-year project development', 'AI / ML implementation', 'Deep learning projects',
    'IoT projects', 'Web application development', 'Android development', 'Dataset preparation',
    'Model training', 'Project documentation', 'IEEE paper guidance', 'PPT preparation',
    'Code explanation', 'Debugging', 'Deployment', 'Viva preparation',
  ];
}
