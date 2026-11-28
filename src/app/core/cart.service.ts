import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from './models';

/** The backend has no cart API, so the cart lives in the browser. The server re-prices everything at checkout. */
@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>(JSON.parse(localStorage.getItem('cp_cart') || '[]'));
  count = computed(() => this.items().length);
  subtotal = computed(() => this.items().reduce((s, i) => s + i.price, 0));
  private save() { localStorage.setItem('cp_cart', JSON.stringify(this.items())); }
  add(i: CartItem) { this.items.update(l => [...l.filter(x => x.project_id !== i.project_id), i]); this.save(); }
  remove(projectId: number) { this.items.update(l => l.filter(x => x.project_id !== projectId)); this.save(); }
  clear() { this.items.set([]); this.save(); }
}
