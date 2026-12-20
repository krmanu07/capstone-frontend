import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './core/guards';

export const routes: Routes = [
  { path: '', title: 'Capstone Project', loadComponent: () => import('./features/home/home').then(m => m.Home) },
  { path: 'projects', title: 'Explore Projects', loadComponent: () => import('./features/projects/projects').then(m => m.Projects) },
  { path: 'abstracts', title: 'Free Abstracts', data: { abstracts: true }, loadComponent: () => import('./features/projects/projects').then(m => m.Projects) },
  { path: 'categories', title: 'Categories', loadComponent: () => import('./features/categories/categories').then(m => m.Categories) },
  { path: 'projects/:slug', loadComponent: () => import('./features/project-details/project-details').then(m => m.ProjectDetails) },
  { path: 'cart', title: 'Cart', loadComponent: () => import('./features/cart/cart').then(m => m.Cart) },
  { path: 'checkout', title: 'Checkout', canActivate: [authGuard], loadComponent: () => import('./features/checkout/checkout').then(m => m.Checkout) },
  { path: 'payment/result', title: 'Payment', canActivate: [authGuard], loadComponent: () => import('./features/checkout/result').then(m => m.PaymentResult) },
  { path: 'login', title: 'Login', loadComponent: () => import('./features/authentication/auth').then(m => m.Login) },
  { path: 'register', title: 'Create account', loadComponent: () => import('./features/authentication/auth').then(m => m.Register) },
  { path: 'account', title: 'My Account', canActivate: [authGuard], loadComponent: () => import('./features/student-dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'admin', title: 'Admin', canActivate: [authGuard, adminGuard], loadComponent: () => import('./features/admin-dashboard/admin').then(m => m.Admin) },
  { path: 'about', title: 'About', loadComponent: () => import('./features/contact/pages').then(m => m.About) },
  { path: 'contact', title: 'Contact', loadComponent: () => import('./features/contact/pages').then(m => m.Contact) },
  { path: 'faq', title: 'FAQ', loadComponent: () => import('./features/contact/pages').then(m => m.Faq) },
  { path: 'assistance', title: 'Project Assistance', loadComponent: () => import('./features/assistance/assistance').then(m => m.Assistance) },
  { path: 'forgot-password', title: 'Forgot password', loadComponent: () => import('./features/authentication/auth').then(m => m.Forgot) },
  { path: 'pest-control', title: '7 Star Pest Control', loadComponent: () => import('./features/pest-control/pest-control').then(m => m.PestControl) },

  
  
  { path: '**', title: 'Not found', loadComponent: () => import('./features/contact/pages').then(m => m.NotFound) },

];