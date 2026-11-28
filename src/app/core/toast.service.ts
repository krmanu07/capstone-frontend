import { Injectable, signal } from '@angular/core';
export interface Toast { id: number; kind: 'ok' | 'err' | 'info'; text: string }
@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);
  private n = 0;
  show(text: string, kind: Toast['kind'] = 'info') {
    const t = { id: ++this.n, kind, text };
    this.toasts.update(l => [...l, t]);
    setTimeout(() => this.toasts.update(l => l.filter(x => x.id !== t.id)), 4000);
  }
  ok(t: string) { this.show(t, 'ok'); }
  err(t: string) { this.show(t, 'err'); }
}
