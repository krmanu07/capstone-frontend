export interface Category { id: number; name: string; slug: string; icon: string }
export interface ProjectCard {
  id: number; slug: string; title: string; short_description: string; technologies: string[];
  category: string; difficulty: string; thumbnail_url: string; has_demo: boolean;
  is_free: boolean; from_price: number; has_abstract: boolean;
}
export interface Pkg { id: number; name: string; description: string; tier: number; price: number }
export interface FileMeta { id: number; kind: string; name: string; min_tier: number; is_free: boolean }
export interface ProjectDetail extends ProjectCard { overview: string; abstract: string; demo_video_url: string; packages: Pkg[]; files: FileMeta[] }
export interface Page<T> { items: T[]; total: number; page: number; size: number }
export interface User { id: number; first_name: string; last_name: string; email: string; phone: string; role: string }
export interface Order { order_number: string; status: string; total: number; created_at: string }
export interface Purchase { project_id: number; order_id: number; tier: number; files: { id: number; kind: string; name: string }[] }
export interface CartItem { project_id: number; slug: string; title: string; package_id: number; package_name: string; price: number }
export interface CheckoutOrder { order_number: string; razorpay_order_id: string; key_id: string; amount: number; currency: string; subtotal: number; tax: number }
