import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <section class="about-hero">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>About</span></div>
      <div class="about-grid">
        <div>
          <span class="eyebrow">About Capstone Project</span>
          <h1>Helping students build work they can explain.</h1>
          <p class="lead">Capstone Project brings final-year engineering projects into one place: free abstracts, real demonstrations, complete packages and guidance from idea to viva.</p>
          <div class="hero-actions">
            <a class="btn" routerLink="/projects">Explore projects</a>
            <a class="btn ghost" routerLink="/assistance">Project assistance</a>
          </div>
        </div>
        <div class="about-panel">
          <h3 style="margin-bottom:18px">What we focus on</h3>
          <div class="grid" style="grid-template-columns:1fr 1fr;gap:18px">
            <div class="stat"><strong>20+</strong><small>Engineering domains</small></div>
            <div class="stat"><strong>Free</strong><small>Abstracts, no sign-up</small></div>
            <div class="stat"><strong>Secure</strong><small>Server-verified payments</small></div>
            <div class="stat"><strong>Viva-ready</strong><small>Reports and slides</small></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <span class="eyebrow">How we work</span>
        <h2>Practical projects, clearly explained</h2>
        <p>Every listing is structured the same way so you can compare quickly and know exactly what you’re getting.</p>
      </div>
      <div class="grid g3">
        @for (v of values; track v.t) {
          <div class="card value-card">
            <span class="icon-badge">{{ v.i }}</span>
            <h3>{{ v.t }}</h3>
            <p>{{ v.d }}</p>
          </div>
        }
      </div>
    </section>

    <section class="section tight">
      <div class="cta-band">
        <div>
          <span class="eyebrow" style="color:#7ef2ff">Start here</span>
          <h2>Find a project that fits your skills.</h2>
          <p>Browse by domain or search by technology. Free abstracts are available before you create an account.</p>
        </div>
        <a class="btn lg cyan" routerLink="/categories">Browse categories</a>
      </div>
    </section>
  </div>
  `,
})
export class About {
  values = [
    { i: '🔍', t: 'Transparent listings', d: 'Each project shows its technologies, difficulty, files and package options before you buy.' },
    { i: '🧱', t: 'Complete packages', d: 'Source code, reports, presentations and datasets are grouped into clear tiers.' },
    { i: '🎓', t: 'Built for the viva', d: 'Documentation and demo notes help you explain design decisions, not just run the code.' },
  ];
}

@Component({
  selector: 'app-contact',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>Contact</span></div>
      <span class="eyebrow">Support</span>
      <h1>Contact us</h1>
      <p class="lead">Questions about a project, an order or a custom build? Send us the details and we’ll point you in the right direction.</p>
    </div>

    <div class="contact-grid">
      <div class="card pad">
        <h3>Send a message</h3>
        <div class="notice info" style="margin:12px 0 18px">
          The contact form isn’t connected yet — the backend has no <code>POST /enquiries</code> endpoint. Use the website link or the support details alongside.
        </div>
        <div class="two">
          <div class="field"><label for="cn">Your name</label><input id="cn" placeholder="Full name" disabled/></div>
          <div class="field"><label for="ce">Email</label><input id="ce" type="email" placeholder="you@example.com" disabled/></div>
        </div>
        <div class="field"><label for="cs">Subject</label><input id="cs" placeholder="Project enquiry / order help" disabled/></div>
        <div class="field"><label for="cm">Message</label><textarea id="cm" rows="4" placeholder="Include the project title or order number where possible." disabled></textarea></div>
        <button class="btn" disabled>Send message</button>
      </div>

      <div class="stack">
        <div class="card info-card">
          <span class="icon-badge">🌐</span>
          <div><b>Website</b><p><a href="https://capstoneprojects.in" target="_blank" rel="noopener">capstoneprojects.in</a></p></div>
        </div>
        <div class="card info-card">
          <span class="icon-badge cyan">⏱</span>
          <div><b>Response time</b><p>We usually reply within one working day. Include your order number for payment questions.</p></div>
        </div>
        <div class="card info-card">
          <span class="icon-badge dark">🧭</span>
          <div><b>Before you write</b><p>Tell us the project title or slug, your domain, team size and deadline. It helps us answer faster.</p></div>
        </div>
        <div class="card pad">
          <h3>Prefer self-service?</h3>
          <p class="muted small">Check the FAQ for downloads, payments and licences, or explore project assistance for custom work.</p>
          <div class="row" style="flex-wrap:wrap;gap:8px">
            <a class="btn ghost sm" routerLink="/faq">Read the FAQ</a>
            <a class="btn ghost sm" routerLink="/assistance">Project assistance</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  `,
})
export class Contact {}

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  template: `
  <div class="wrap" style="max-width:820px">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>FAQ</span></div>
      <span class="eyebrow">Help centre</span>
      <h1>Frequently asked questions</h1>
      <p class="lead">Short answers about abstracts, payments, downloads and licences.</p>
    </div>
    <div class="faq-list">
      @for (q of qs; track q[0]) {
        <details>
          <summary>{{ q[0] }}</summary>
          <p>{{ q[1] }}</p>
        </details>
      }
    </div>
    <div class="card pad" style="margin-top:22px">
      <div class="between" style="flex-wrap:wrap">
        <div><h3 style="margin-bottom:4px">Still stuck?</h3><p class="muted small" style="margin:0">Send us the project title or order number.</p></div>
        <a class="btn" routerLink="/contact">Contact support</a>
      </div>
    </div>
  </div>
  `,
})
export class Faq {
  qs = [
    ['Can I download abstracts without an account?', 'Yes. Free abstracts download without registering. The download link points directly at the backend and is logged for abuse prevention.'],
    ['When do I get my files after paying?', 'As soon as our server confirms the payment with Razorpay. This is normally instant; if it’s delayed, the order shows as “payment initiated” until confirmation arrives.'],
    ['Which payment methods are supported?', 'Whatever Razorpay offers for the account: UPI, debit/credit cards, net banking and more. Card details never touch our servers.'],
    ['Can I buy the same project twice?', 'No. Each project package is licensed once per account. You can upgrade to a higher package, and higher tiers include lower-tier files.'],
    ['What is included in a package?', 'Starter includes the abstract, report and setup guide. Complete adds source code, PPT and demo. Premium adds the dataset, deployment guide and viva support.'],
    ['Are the demo videos the actual project?', 'When a project has a demo, it appears on the project page. If no demo is listed, the owner hasn’t uploaded one yet.'],
  ];
}

@Component({
  selector: 'app-nf',
  imports: [RouterLink],
  template: `
  <div class="wrap section" style="max-width:620px;margin:0 auto;text-align:center">
    <div class="empty" style="padding:64px 28px">
      <span class="icon-badge" style="width:64px;height:64px;font-size:28px;margin:0 auto 18px">🧭</span>
      <h1 style="font-size:3rem;margin-bottom:6px">404</h1>
      <h3>Page not found</h3>
      <p>The link may be broken, or the page may have moved.</p>
      <div class="row" style="justify-content:center;flex-wrap:wrap">
        <a class="btn" routerLink="/">Go home</a>
        <a class="btn ghost" routerLink="/projects">Browse projects</a>
      </div>
    </div>
  </div>
  `,
})
export class NotFound {}
