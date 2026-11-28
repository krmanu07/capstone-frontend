import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-result',
  imports: [RouterLink],
  template: `
  <div class="wrap section" style="max-width:600px;margin:0 auto">
    <div class="card pad" style="padding:40px 32px;text-align:center">
      @switch (status()) {
        @case ('paid') {
          <div class="result-icon ok">✓</div>
          <h1 style="font-size:1.9rem">Payment confirmed</h1>
          <p class="muted">Order <b>{{ order() }}</b> has been verified by our server. Your files are ready to download.</p>
          <a class="btn" routerLink="/account" [queryParams]="{tab:'purchases'}">Go to my purchases →</a>
        }
        @case ('payment_initiated') {
          <div class="result-icon wait">…</div>
          <h1 style="font-size:1.9rem">Confirming payment</h1>
          <p class="muted">Order <b>{{ order() }}</b> is being confirmed by Razorpay. Your files unlock automatically once the webhook arrives.</p>
          <a class="btn" routerLink="/account" [queryParams]="{tab:'orders'}">Check my orders</a>
        }
        @case ('pending') {
          <div class="result-icon wait">…</div>
          <h1 style="font-size:1.9rem">Confirming payment</h1>
          <p class="muted">Order <b>{{ order() }}</b> is pending confirmation. This is usually instant — refresh your orders in a moment.</p>
          <a class="btn" routerLink="/account" [queryParams]="{tab:'orders'}">Check my orders</a>
        }
        @default {
          <div class="result-icon bad">!</div>
          <h1 style="font-size:1.9rem">Payment not completed</h1>
          <p class="muted">{{ msg() || 'The payment failed or was cancelled. You have not been charged for any unlocked files.' }}</p>
          <a class="btn" routerLink="/cart">Back to cart</a>
        }
      }
    </div>
    <p class="muted small" style="margin-top:16px">Need help with an order? <a routerLink="/contact">Contact support</a>.</p>
  </div>
  `,
})
export class PaymentResult {
  status = input('');
  order = input('');
  msg = input('');
}
