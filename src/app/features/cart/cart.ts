import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  template: `
  <div class="wrap">
    <div class="page-head">
      <div class="crumbs"><a routerLink="/">Home</a><span>/</span><span>Cart</span></div>
      <span class="eyebrow">Your selection</span>
      <h1>Your cart</h1>
      <p class="lead">One licence per project. You can upgrade to a higher package later.</p>
    </div>

    @if (!cart.items().length) {
      <div class="section" style="padding-top:20px">
        <div class="empty" style="max-width:620px;margin:0 auto">
          <span class="icon-badge">🛒</span>
          <h3>Your cart is empty</h3>
          <p>Browse the catalogue and add a project package to get started.</p>
          <a class="btn" routerLink="/projects">Explore projects</a>
        </div>
      </div>
    } @else {
      <div class="steps">
        <span class="step on"><i>1</i> Cart</span><span class="step-line"></span>
        <span class="step"><i>2</i> Details</span><span class="step-line"></span>
        <span class="step"><i>3</i> Payment</span>
      </div>

      <div class="cart-layout">
        <div class="card table-wrap">
          <table>
            <thead><tr><th>Project</th><th>Package</th><th>Price</th><th></th></tr></thead>
            <tbody>
              @for (i of cart.items(); track i.project_id) {
                <tr>
                  <td><a [routerLink]="['/projects', i.slug]" style="font-weight:600">{{ i.title }}</a></td>
                  <td class="muted">{{ i.package_name }}</td>
                  <td><b>₹{{ i.price }}</b></td>
                  <td style="text-align:right"><button class="btn ghost sm" (click)="cart.remove(i.project_id)">Remove</button></td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <div class="card pad summary">
          <h3>Order summary</h3>
          <div class="summary-row"><span>Items ({{ cart.count() }})</span><span>₹{{ cart.subtotal() }}</span></div>
          <div class="summary-row"><span>Tax</span><span class="muted">Calculated at checkout</span></div>
          <div class="summary-row total"><span>Estimated total</span><b>₹{{ cart.subtotal() }}</b></div>
          <p class="muted small" style="margin-top:8px">The server recalculates prices, tax and the final total before payment. Digital products are non-refundable once files are downloaded.</p>
          <a class="btn block" routerLink="/checkout">Proceed to checkout →</a>
          <a class="btn ghost block" routerLink="/projects" style="margin-top:8px">Continue shopping</a>
        </div>
      </div>
    }
  </div>
  `,
})
export class Cart { cart = inject(CartService); }
