import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { errText } from '../../core/interceptor';
import { CheckoutOrder } from '../../core/models';
import { ToastService } from '../../core/toast.service';

declare const Razorpay: any;

function loadRazorpay(): Promise<boolean> {
  return new Promise(res => {
    if (typeof Razorpay !== 'undefined') return res(true);
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => res(true);
    s.onerror = () => res(false);
    document.body.appendChild(s);
  });
}

@Component({
  selector: 'app-checkout',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><a routerLink="/cart">Cart</a><span>/</span><span>Checkout</span></div>
      <span class="eyebrow">Secure checkout</span>
      <h1>Checkout</h1>
      <p class="lead">Confirm your details and pay securely. Files unlock as soon as the backend confirms the payment.</p>
    </div>

    @if (!cart.items().length) {
      <div class="section" style="padding-top:20px">
        <div class="empty" style="max-width:620px;margin:0 auto">
          <span class="icon-badge">🛒</span><h3>Nothing to check out</h3>
          <p>Your cart is empty. Add a project package first.</p>
          <a class="btn" routerLink="/projects">Explore projects</a>
        </div>
      </div>
    } @else {
      <div class="steps">
        <span class="step on"><i>✓</i> Cart</span><span class="step-line"></span>
        <span class="step on"><i>2</i> Details</span><span class="step-line"></span>
        <span class="step"><i>3</i> Payment</span>
      </div>

      <div class="cart-layout">
        <div class="stack">
          <div class="card pad">
            <div class="between"><h3 style="margin:0">Billing details</h3><span class="tag free">Account verified</span></div>
            <div class="dash-user" style="margin-top:16px;padding-bottom:0;border:0">
              <span class="avatar lg">{{ initials() }}</span>
              <div>
                <b>{{ auth.user()?.first_name }} {{ auth.user()?.last_name }}</b>
                <small>{{ auth.user()?.email }}</small>
                <small>{{ auth.user()?.phone }}</small>
              </div>
            </div>
            <div class="notice info" style="margin-top:16px">
              Need to change these details? Update them from your account page before paying, or contact support.
            </div>
          </div>

          <div class="card pad">
            <h3>Payment method</h3>
            <p class="muted small">Payments are processed by Razorpay. You can pay with UPI, debit or credit cards, and net banking.</p>
            <div class="assist-item" style="margin-top:12px">
              <span class="icon-badge" style="width:34px;height:34px;font-size:15px;border-radius:9px">₹</span>
              <span><b style="display:block;font-size:13px">Razorpay secure checkout</b><small class="muted">PCI-DSS compliant · 3D Secure · no card details touch our servers</small></span>
            </div>
            <p class="muted small" style="margin-top:14px">The final amount is recalculated on the server, including tax, before the payment window opens.</p>
          </div>
        </div>

        <div class="card pad summary">
          <h3>Order summary</h3>
          @for (i of cart.items(); track i.project_id) {
            <div class="summary-row">
              <span>{{ i.title }}<br/><small class="muted">{{ i.package_name }}</small></span>
              <span>₹{{ i.price }}</span>
            </div>
          }
          <hr/>
          <div class="summary-row"><span>Subtotal</span><b>₹{{ cart.subtotal() }}</b></div>
          <div class="summary-row"><span>Tax</span><span class="muted">Calculated by server</span></div>
          <div class="summary-row total"><span>Total due</span><b>₹{{ cart.subtotal() }}</b></div>

          <button class="btn lg block" [disabled]="busy()" (click)="pay()">
            @if (busy()) {<span class="spinner"></span> Processing…} @else {Pay securely →}
          </button>
          <div class="secure-note">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
            <span>Your files are released only after our server verifies the payment with Razorpay.</span>
          </div>
        </div>
      </div>
    }
  </div>
  `,
})
export class Checkout {
  auth = inject(AuthService);
  cart = inject(CartService);
  private api = inject(ApiService);
  private router = inject(Router);
  private toast = inject(ToastService);
  busy = signal(false);
  initials = computed(() => {
    const u = this.auth.user();
    return u ? `${u.first_name[0] ?? ''}${u.last_name[0] ?? ''}`.toUpperCase() : '';
  });

  async pay() {
    this.busy.set(true);
    if (!(await loadRazorpay())) {
      this.busy.set(false);
      return this.toast.err('Could not load Razorpay. Check your connection and try again.');
    }
    this.api.createOrder(this.cart.items().map(i => i.package_id)).subscribe({
      next: o => this.open(o),
      error: e => { this.busy.set(false); this.toast.err(errText(e, 'Could not create order')); },
    });
  }

  private open(o: CheckoutOrder) {
    const u = this.auth.user()!;
    const rz = new Razorpay({
      key: o.key_id, amount: o.amount, currency: o.currency, order_id: o.razorpay_order_id,
      name: 'Capstone Project', description: `Order ${o.order_number}`,
      prefill: { name: `${u.first_name} ${u.last_name}`, email: u.email, contact: u.phone },
      theme: { color: '#315EFB' },
      handler: (r: any) => this.api.verify(r).subscribe({
        next: v => {
          if (v.status === 'paid') this.cart.clear();
          this.router.navigate(['/payment/result'], { queryParams: { status: v.status, order: v.order_number } });
        },
        error: e => this.router.navigate(['/payment/result'], { queryParams: { status: 'failed', order: o.order_number, msg: errText(e) } }),
      }),
      modal: { ondismiss: () => this.busy.set(false) },
    });
    rz.on('payment.failed', () => this.router.navigate(['/payment/result'], { queryParams: { status: 'failed', order: o.order_number } }));
    rz.open();
  }
}
