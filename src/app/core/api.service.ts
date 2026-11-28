import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Category, CheckoutOrder, Order, Page, ProjectCard, ProjectDetail, Purchase } from './models';

export const API = '/api/v1';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  categories() { return this.http.get<Category[]>(`${API}/categories`); }
  projects(p: Record<string, string | number | boolean | undefined>) {
    const params: Record<string, string> = {};
    Object.entries(p).forEach(([k, v]) => { if (v !== undefined && v !== '' && v !== false) params[k] = String(v); });
    return this.http.get<Page<ProjectCard>>(`${API}/projects`, { params });
  }
  project(slug: string) { return this.http.get<ProjectDetail>(`${API}/projects/${slug}`); }
  createOrder(package_ids: number[]) { return this.http.post<CheckoutOrder>(`${API}/checkout/create-order`, { package_ids }); }
  verify(body: object) { return this.http.post<{ status: string; order_number: string }>(`${API}/payments/verify`, body); }
  orders() { return this.http.get<Order[]>(`${API}/orders`); }
  purchases() { return this.http.get<Purchase[]>(`${API}/downloads/my-purchases`); }
  downloadLink(fileId: number) { return this.http.post<{ url: string; expires_in: number }>(`${API}/downloads/${fileId}/link`, {}); }
  abstractUrl(fileId: number) { return `${API}/downloads/abstract/${fileId}`; }
}
