import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

const BUSINESS_NAME = '7 Star Pest Control';
const PHONE = '7878007100'; // 10 digits, no +91
const HERO_IMG = '/images/pest-hero.jpg'; // optional photo, see notes below

@Component({
  selector: 'app-pest-control',
  imports: [ReactiveFormsModule],
  template: `
    <div class="page">
      <!-- top bar -->
      <div class="topbar">
        <span>📞 Call us: <a [href]="'tel:+91' + phone">+91 {{ phone }}</a></span>
        <span class="hide-sm">⏰ Open every day, 8 AM - 8 PM</span>
      </div>

      <!-- header -->
      <header class="nav">
        <a class="brand" (click)="go('top')">
          <span class="logo">7★</span>
          <span>7 Star <b>Pest Control</b></span>
        </a>
        <nav class="links">
          <a (click)="go('services')">Services</a>
          <a (click)="go('why')">Why Us</a>
          <a (click)="go('process')">How It Works</a>
          <a (click)="go('reviews')">Reviews</a>
          <a (click)="go('faq')">FAQ</a>
          <a (click)="go('booking')">Contact</a>
        </nav>
        <a class="btn small" [href]="'tel:+91' + phone">📞 Call Now</a>
      </header>

      <!-- hero -->
      <section class="hero" id="top" [style.background-image]="heroBg">
        <div class="hero-inner">
          <span class="pill">✔ Trusted Pest Control Experts</span>
          <h1>Get Rid of Pests. <span>Protect Your Home.</span></h1>
          <p>Safe, fast and effective pest control for homes, offices and shops. Govt-approved chemicals, trained technicians and a service warranty.</p>
          <div class="actions">
            <button class="btn" (click)="go('booking')">Book Free Inspection</button>
            <a class="btn ghost" [href]="'https://wa.me/91' + phone" target="_blank" rel="noopener">💬 WhatsApp Us</a>
          </div>
          <div class="trust">
            <span>✔ Same-day service</span><span>✔ Child &amp; pet safe</span><span>✔ Service warranty</span>
          </div>
        </div>
      </section>

      <!-- stats -->
      <section class="stats">
        @for (s of stats; track s.label) {
          <div><b>{{ s.value }}</b><span>{{ s.label }}</span></div>
        }
      </section>

      <!-- services -->
      <section class="block" id="services">
        <p class="eyebrow">What We Do</p>
        <h2>Our Pest Control Services</h2>
        <p class="sub">Complete solutions for every pest problem, for homes and businesses.</p>
        <div class="grid">
          @for (s of services; track s.title) {
            <div class="card">
              <div class="icon">{{ s.icon }}</div>
              <h3>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
              <a class="link" (click)="pick(s.title)">Book this service →</a>
            </div>
          }
        </div>
      </section>

      <!-- why -->
      <section class="block alt" id="why">
        <p class="eyebrow">Why 7 Star</p>
        <h2>Why Customers Choose Us</h2>
        <div class="grid">
          @for (w of why; track w.title) {
            <div class="card center-text">
              <div class="icon big">{{ w.icon }}</div>
              <h3>{{ w.title }}</h3>
              <p>{{ w.desc }}</p>
            </div>
          }
        </div>
      </section>

      <!-- process -->
      <section class="block" id="process">
        <p class="eyebrow">Simple Process</p>
        <h2>How It Works</h2>
        <div class="steps">
          @for (st of steps; track st.title; let i = $index) {
            <div class="step">
              <div class="num">{{ i + 1 }}</div>
              <h3>{{ st.title }}</h3>
              <p>{{ st.desc }}</p>
            </div>
          }
        </div>
      </section>

      <!-- call banner -->
      <section class="banner">
        <div>
          <h2>Pest problem? Don't wait.</h2>
          <p>Call now for a free inspection and quote.</p>
        </div>
        <a class="btn light" [href]="'tel:+91' + phone">📞 +91 {{ phone }}</a>
      </section>

      <!-- reviews -->
      <section class="block alt" id="reviews">
        <p class="eyebrow">Testimonials</p>
        <h2>What Our Customers Say</h2>
        <div class="grid">
          @for (r of reviews; track r.name) {
            <div class="card">
              <div class="stars">★★★★★</div>
              <p>"{{ r.text }}"</p>
              <b>{{ r.name }}</b> <small>· {{ r.place }}</small>
            </div>
          }
        </div>
      </section>

      <!-- faq -->
      <section class="block" id="faq">
        <p class="eyebrow">FAQ</p>
        <h2>Frequently Asked Questions</h2>
        <div class="faq">
          @for (f of faqs; track f.q; let i = $index) {
            <div class="qa" [class.open]="openFaq() === i">
              <button (click)="openFaq.set(openFaq() === i ? -1 : i)">
                {{ f.q }} <span>{{ openFaq() === i ? '−' : '+' }}</span>
              </button>
              @if (openFaq() === i) { <p>{{ f.a }}</p> }
            </div>
          }
        </div>
      </section>

      <!-- booking -->
      <section class="block alt" id="booking">
        <p class="eyebrow">Book Now</p>
        <h2>Book the Service</h2>
        <p class="sub">Fill the form and your details will be sent to us on WhatsApp.</p>
        @if (submitted()) {
          <div class="success">Thank you! Your booking details were sent via WhatsApp. We will contact you shortly.</div>
        }
        <form [formGroup]="form" (ngSubmit)="submit()" class="form">
          <label>Full Name *
            <input formControlName="name" placeholder="Your name" />
            @if (bad('name')) { <small>Please enter your name</small> }
          </label>
          <label>Phone Number *
            <input formControlName="phone" placeholder="10-digit mobile number" inputmode="numeric" maxlength="10" />
            @if (bad('phone')) { <small>Enter a valid 10-digit phone number</small> }
          </label>
          <label>Email (optional)
            <input formControlName="email" type="email" placeholder="you@example.com" />
            @if (bad('email')) { <small>Enter a valid email</small> }
          </label>
          <label>Address *
            <textarea formControlName="address" rows="2" placeholder="Full address"></textarea>
            @if (bad('address')) { <small>Please enter your address</small> }
          </label>
          <label>Service Type *
            <select formControlName="service">
              <option value="">Select a service</option>
              @for (s of services; track s.title) { <option [value]="s.title">{{ s.title }}</option> }
            </select>
            @if (bad('service')) { <small>Please select a service</small> }
          </label>
          <div class="row">
            <label>Preferred Date *
              <input formControlName="date" type="date" [min]="today" />
              @if (bad('date')) { <small>Please choose a date</small> }
            </label>
            <label>Preferred Time
              <select formControlName="time">
                <option value="Morning (9am - 12pm)">Morning (9am - 12pm)</option>
                <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                <option value="Evening (4pm - 7pm)">Evening (4pm - 7pm)</option>
              </select>
            </label>
          </div>
          <label>Message / Details
            <textarea formControlName="message" rows="3" placeholder="Tell us about the problem"></textarea>
          </label>
          <button class="btn" type="submit">Book via WhatsApp</button>
        </form>
      </section>

      <!-- footer -->
      <footer class="footer">
        <div class="f-grid">
          <div>
            <div class="brand light-brand"><span class="logo">7★</span><span>7 Star <b>Pest Control</b></span></div>
            <p>Safe, fast and effective pest control for homes and businesses.</p>
          </div>
          <div>
            <h4>Services</h4>
            <a (click)="pick('General Pest Control')">General Pest Control</a>
            <a (click)="pick('Termite Control')">Termite Control</a>
            <a (click)="pick('Cockroach Control')">Cockroach Control</a>
            <a (click)="pick('Bed Bug Treatment')">Bed Bug Treatment</a>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a (click)="go('why')">Why Us</a>
            <a (click)="go('process')">How It Works</a>
            <a (click)="go('reviews')">Reviews</a>
            <a (click)="go('faq')">FAQ</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a [href]="'tel:+91' + phone">📞 +91 {{ phone }}</a>
            <a [href]="'https://wa.me/91' + phone" target="_blank" rel="noopener">💬 WhatsApp</a>
            <span>⏰ Mon - Sun, 8 AM - 8 PM</span>
          </div>
        </div>
        <div class="copy">© 2026 {{ name }}. All rights reserved.</div>
      </footer>

      <!-- floating buttons -->
      <div class="float">
        <a class="fab wa" [href]="'https://wa.me/91' + phone" target="_blank" rel="noopener" title="WhatsApp">💬</a>
        <a class="fab call" [href]="'tel:+91' + phone" title="Call">📞</a>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .page { position: fixed; inset: 0; z-index: 99999; overflow-y: auto; background: #fff; color: #1f2937; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; scroll-behavior: smooth; }
    a { cursor: pointer; }
    .topbar { background: #052e16; color: #d1fae5; font-size: .85rem; padding: 8px 24px; display: flex; justify-content: space-between; gap: 12px; }
    .topbar a { color: #fff; font-weight: 600; text-decoration: none; }
    .nav { position: sticky; top: 0; z-index: 10; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.08); display: flex; align-items: center; justify-content: space-between; padding: 12px 24px; gap: 16px; }
    .brand { display: flex; align-items: center; gap: 10px; font-size: 1.15rem; text-decoration: none; color: #052e16; }
    .brand b { color: #16a34a; }
    .logo { background: linear-gradient(135deg, #16a34a, #052e16); color: #fff; font-weight: 800; padding: 7px 9px; border-radius: 10px; font-size: .95rem; }
    .links { display: flex; gap: 22px; }
    .links a { color: #374151; font-weight: 500; text-decoration: none; }
    .links a:hover { color: #16a34a; }
    .btn { display: inline-block; padding: 13px 28px; border-radius: 10px; border: 2px solid #16a34a; background: #16a34a; color: #fff; font-weight: 700; cursor: pointer; text-decoration: none; font-size: 1rem; transition: transform .15s, box-shadow .15s; }
    .btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(22,163,74,.35); }
    .btn.small { padding: 9px 18px; font-size: .92rem; }
    .btn.ghost { background: transparent; color: #fff; border-color: #fff; }
    .btn.light { background: #fff; color: #052e16; border-color: #fff; }
    .hero { background-size: cover; background-position: center; color: #fff; padding: 110px 24px 100px; }
    .hero-inner { max-width: 820px; margin: 0 auto; text-align: center; }
    .pill { display: inline-block; background: rgba(255,255,255,.15); border: 1px solid rgba(255,255,255,.35); padding: 6px 16px; border-radius: 999px; font-size: .9rem; margin-bottom: 18px; }
    .hero h1 { font-size: 3.1rem; line-height: 1.15; margin: 0 0 16px; }
    .hero h1 span { color: #86efac; }
    .hero p { font-size: 1.15rem; margin: 0 auto 28px; max-width: 640px; color: #ecfdf5; }
    .actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
    .trust { display: flex; gap: 22px; justify-content: center; flex-wrap: wrap; margin-top: 26px; font-size: .95rem; color: #bbf7d0; }
    .stats { max-width: 1000px; margin: -48px auto 0; position: relative; background: #fff; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,.12); display: grid; grid-template-columns: repeat(4, 1fr); padding: 26px 10px; text-align: center; }
    .stats b { display: block; font-size: 2.1rem; color: #16a34a; }
    .stats span { color: #6b7280; font-size: .95rem; }
    .block { max-width: 1140px; margin: 0 auto; padding: 80px 24px; }
    .block.alt { max-width: none; background: #f0fdf4; }
    .block.alt > * { max-width: 1092px; margin-left: auto; margin-right: auto; }
    .eyebrow { text-align: center; color: #16a34a; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: .85rem; margin: 0 0 6px; }
    h2 { text-align: center; font-size: 2.1rem; margin: 0 0 10px; color: #052e16; }
    .sub { text-align: center; color: #6b7280; margin: 0 auto 38px; max-width: 560px; }
    .block h2 + .grid, .block h2 + .steps, .block h2 + .faq { margin-top: 38px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 22px; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 26px; box-shadow: 0 4px 14px rgba(0,0,0,.04); transition: transform .2s, box-shadow .2s; }
    .card:hover { transform: translateY(-6px); box-shadow: 0 16px 34px rgba(22,163,74,.18); border-color: #86efac; }
    .icon { font-size: 2rem; background: #dcfce7; width: 58px; height: 58px; display: grid; place-items: center; border-radius: 14px; margin-bottom: 12px; }
    .icon.big { margin-left: auto; margin-right: auto; }
    .center-text { text-align: center; }
    .card h3 { margin: 0 0 8px; font-size: 1.15rem; }
    .card p { margin: 0 0 12px; color: #6b7280; font-size: .95rem; line-height: 1.55; }
    .link { color: #16a34a; font-weight: 600; font-size: .92rem; }
    .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 24px; }
    .step { text-align: center; }
    .num { width: 56px; height: 56px; border-radius: 50%; background: #16a34a; color: #fff; font-size: 1.4rem; font-weight: 800; display: grid; place-items: center; margin: 0 auto 12px; }
    .step p { color: #6b7280; font-size: .95rem; }
    .banner { background: linear-gradient(135deg, #052e16, #16a34a); color: #fff; padding: 46px 24px; display: flex; justify-content: center; align-items: center; gap: 40px; flex-wrap: wrap; text-align: center; }
    .banner h2 { color: #fff; text-align: left; margin: 0 0 4px; }
    .banner p { margin: 0; color: #d1fae5; }
    .stars { color: #f59e0b; font-size: 1.2rem; margin-bottom: 8px; }
    .faq { max-width: 760px; margin: 0 auto; display: grid; gap: 12px; }
    .qa { border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
    .qa.open { border-color: #16a34a; }
    .qa button { width: 100%; text-align: left; background: #fff; border: 0; padding: 16px 20px; font: inherit; font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; }
    .qa span { color: #16a34a; font-size: 1.3rem; line-height: 1; }
    .qa p { margin: 0; padding: 0 20px 18px; color: #6b7280; line-height: 1.6; }
    .form { max-width: 660px; margin: 0 auto; display: grid; gap: 14px; background: #fff; padding: 28px; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,.08); }
    .form label { display: grid; gap: 6px; font-weight: 600; font-size: .95rem; }
    .form input, .form select, .form textarea { padding: 11px 13px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; }
    .form input:focus, .form select:focus, .form textarea:focus { outline: 2px solid #86efac; border-color: #16a34a; }
    .form small { color: #dc2626; font-weight: 400; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .success { max-width: 660px; margin: 0 auto 18px; padding: 14px; background: #dcfce7; border: 1px solid #16a34a; border-radius: 10px; color: #14532d; }
    .footer { background: #052e16; color: #bbf7d0; padding: 56px 24px 0; }
    .f-grid { max-width: 1140px; margin: 0 auto; display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.3fr; gap: 30px; }
    .footer h4 { color: #fff; margin: 0 0 12px; }
    .footer a, .footer span { display: block; color: #bbf7d0; text-decoration: none; margin-bottom: 8px; font-size: .95rem; }
    .footer a:hover { color: #fff; }
    .footer p { line-height: 1.6; font-size: .95rem; }
    .light-brand { color: #fff; margin-bottom: 10px; }
    .light-brand b { color: #86efac; }
    .copy { max-width: 1140px; margin: 36px auto 0; padding: 20px 0; border-top: 1px solid rgba(255,255,255,.15); text-align: center; font-size: .88rem; }
    .float { position: fixed; right: 18px; bottom: 18px; display: grid; gap: 12px; z-index: 100000; }
    .fab { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; font-size: 1.5rem; text-decoration: none; box-shadow: 0 6px 18px rgba(0,0,0,.3); }
    .fab.wa { background: #25d366; }
    .fab.call { background: #16a34a; }
    @media (max-width: 860px) {
      .links { display: none; }
      .hero h1 { font-size: 2.2rem; }
      .stats { grid-template-columns: repeat(2, 1fr); gap: 18px; margin: -40px 16px 0; }
      .f-grid { grid-template-columns: 1fr 1fr; }
      .hide-sm { display: none; }
    }
    @media (max-width: 560px) { .row { grid-template-columns: 1fr; } .f-grid { grid-template-columns: 1fr; } .banner h2 { text-align: center; } }
  `,
})
export class PestControl {
  name = BUSINESS_NAME;
  phone = PHONE;
  today = new Date().toISOString().split('T')[0];
  submitted = signal(false);
  openFaq = signal(0);

  heroBg = `linear-gradient(rgba(5,46,22,.82), rgba(22,101,52,.78)), url('${HERO_IMG}'), linear-gradient(135deg, #052e16, #16a34a)`;

  stats = [
    { value: '5000+', label: 'Happy Customers' },
    { value: '10+', label: 'Years Experience' },
    { value: '100%', label: 'Safe Chemicals' },
    { value: '24/7', label: 'Support' },
  ];

  services = [
    { icon: '🏠', title: 'General Pest Control', desc: 'Complete treatment for common household pests.' },
    { icon: '🪳', title: 'Cockroach Control', desc: 'Gel and spray treatment for kitchens and bathrooms.' },
    { icon: '🏗️', title: 'Termite Control', desc: 'Pre and post construction anti-termite treatment.' },
    { icon: '🛏️', title: 'Bed Bug Treatment', desc: 'Effective removal from beds, sofas and furniture.' },
    { icon: '🐀', title: 'Rodent Control', desc: 'Rat and mice control with safe baiting and proofing.' },
    { icon: '🦟', title: 'Mosquito Control', desc: 'Fogging and larvicide treatment for homes and societies.' },
    { icon: '🐜', title: 'Ant Control', desc: 'Remove ant colonies from walls, floors and gardens.' },
    { icon: '🦎', title: 'Lizard and Spider Control', desc: 'Safe treatment to keep lizards and spiders away.' },
    { icon: '🪵', title: 'Wood Borer Treatment', desc: 'Protect wooden furniture and fittings from borers.' },
    { icon: '🏢', title: 'Commercial Pest Control', desc: 'Annual contracts for offices, shops and restaurants.' },
  ];

  why = [
    { icon: '👨‍🔧', title: 'Trained Technicians', desc: 'Experienced, uniformed and verified professionals.' },
    { icon: '🌿', title: 'Safe Chemicals', desc: 'Eco-friendly, odour-free and safe for kids and pets.' },
    { icon: '⚡', title: 'Same-Day Service', desc: 'Quick response and on-time service at your doorstep.' },
    { icon: '🛡️', title: 'Service Warranty', desc: 'Free re-service if pests return within the warranty.' },
    { icon: '💰', title: 'Affordable Pricing', desc: 'Transparent quotes with no hidden charges.' },
    { icon: '✅', title: 'Free Inspection', desc: 'We inspect first and suggest the right treatment.' },
  ];

  steps = [
    { title: 'Book', desc: 'Call us or fill the booking form.' },
    { title: 'Inspect', desc: 'Our expert inspects and gives a quote.' },
    { title: 'Treat', desc: 'Safe and effective treatment is done.' },
    { title: 'Relax', desc: 'Enjoy a pest-free space with warranty.' },
  ];

  // Replace these with real customer reviews
  reviews = [
    { name: 'Customer Name', place: 'Your City', text: 'Very professional team. The cockroaches were gone in one visit.' },
    { name: 'Customer Name', place: 'Your City', text: 'On time, polite staff and no smell. Highly recommended.' },
    { name: 'Customer Name', place: 'Your City', text: 'Termite treatment was done neatly with a proper warranty.' },
  ];

  faqs = [
    { q: 'Is the treatment safe for children and pets?', a: 'Yes. We use safe, approved chemicals. We advise keeping kids and pets out of the treated area for a few hours.' },
    { q: 'How long does the service take?', a: 'Most home treatments take 1 to 2 hours depending on the size of the property.' },
    { q: 'Do you give a warranty?', a: 'Yes. We provide a service warranty and free re-service if pests return within the warranty period.' },
    { q: 'How soon can you visit?', a: 'We offer same-day and next-day service in most areas. Call or WhatsApp us to confirm.' },
  ];

  form;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.nonNullable.group({
      name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      email: ['', Validators.email],
      address: ['', Validators.required],
      service: ['', Validators.required],
      date: ['', Validators.required],
      time: ['Morning (9am - 12pm)'],
      message: [''],
    });
  }

  go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  pick(service: string) {
    this.form.patchValue({ service });
    this.go('booking');
  }

  bad(field: string) {
    const c = this.form.get(field);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const text =
      `*New Booking - ${BUSINESS_NAME}*\n` +
      `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email || '-'}\n` +
      `Address: ${v.address}\nService: ${v.service}\n` +
      `Date: ${v.date}\nTime: ${v.time}\nDetails: ${v.message || '-'}`;
    window.open(`https://wa.me/91${PHONE}?text=${encodeURIComponent(text)}`, '_blank');
    this.submitted.set(true);
    this.form.reset({ time: 'Morning (9am - 12pm)' });
  }
}