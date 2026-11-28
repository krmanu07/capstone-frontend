import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { errText } from '../../core/interceptor';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="auth-shell">
    <aside class="auth-aside">
      <span class="badge">Student workspace</span>
      <h2 style="margin-top:18px">Pick up where you left off.</h2>
      <p>Your purchases, downloads and order history live here. Sign in to access files you’ve already unlocked.</p>
      <div class="auth-points">
        <div><i>✓</i><span>Download files again whenever you need them.</span></div>
        <div><i>✓</i><span>Track order status and payment confirmation.</span></div>
        <div><i>✓</i><span>Upgrade a package without losing your licence.</span></div>
      </div>
    </aside>

    <div class="auth-main">
      <div class="auth-card">
        <div class="card">
          <span class="eyebrow">Welcome back</span>
          <h1>Login</h1>
          <p class="lead">Access your purchases and downloads.</p>

          <form [formGroup]="f" (ngSubmit)="submit()">
            <div class="field">
              <label for="e">Email address</label>
              <input id="e" type="email" formControlName="email" autocomplete="email" placeholder="you@example.com"/>
              @if (f.controls.email.touched && f.controls.email.invalid) {<div class="err">Enter a valid email address</div>}
            </div>
            <div class="field">
              <label for="p">Password</label>
              <input id="p" type="password" formControlName="password" autocomplete="current-password" placeholder="Your password"/>
              @if (f.controls.password.touched && f.controls.password.invalid) {<div class="err">Password is required</div>}
            </div>
            <button class="btn block lg" [disabled]="busy()">
              @if (busy()) {<span class="spinner"></span> Signing in…} @else {Sign in →}
            </button>
          </form>

          <p class="auth-alt"><a routerLink="/forgot-password">Forgot password?</a> · New here? <a routerLink="/register">Create an account</a></p>
        </div>
      </div>
    </div>
  </div>
  `,
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);
  next = input<string>();
  busy = signal(false);
  f = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  submit() {
    this.f.markAllAsTouched();
    if (this.f.invalid) return;
    this.busy.set(true);
    const v = this.f.getRawValue();
    this.auth.login(v.email, v.password).subscribe({
      next: () => { this.toast.ok('Welcome back!'); this.router.navigateByUrl(this.next() || '/account'); },
      error: e => { this.busy.set(false); this.toast.err(errText(e, 'Login failed')); },
    });
  }
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="auth-shell">
    <aside class="auth-aside">
      <span class="badge">Create your account</span>
      <h2 style="margin-top:18px">Everything you need, in one place.</h2>
      <p>Create a free account to buy packages, download files and keep your order history together.</p>
      <div class="auth-points">
        <div><i>1</i><span>Browse projects and free abstracts without an account.</span></div>
        <div><i>2</i><span>Create an account when you’re ready to buy.</span></div>
        <div><i>3</i><span>Files unlock automatically after payment confirmation.</span></div>
      </div>
    </aside>

    <div class="auth-main">
      <div class="auth-card">
        <div class="card">
          <span class="eyebrow">Get started</span>
          <h1>Create account</h1>
          <p class="lead">Register to buy and download project packages.</p>

          <form [formGroup]="f" (ngSubmit)="submit()">
            <div class="two">
              <div class="field"><label for="fn">First name</label><input id="fn" formControlName="first_name" autocomplete="given-name"/></div>
              <div class="field"><label for="ln">Last name</label><input id="ln" formControlName="last_name" autocomplete="family-name"/></div>
            </div>
            <div class="field"><label for="em">Email address</label><input id="em" type="email" formControlName="email" autocomplete="email" placeholder="you@example.com"/></div>
            <div class="field">
              <label for="ph">Phone number</label>
              <input id="ph" formControlName="phone" placeholder="10–15 digits" autocomplete="tel"/>
              @if (f.controls.phone.touched && f.controls.phone.invalid) {<div class="err">Enter 10–15 digits, with an optional + prefix</div>}
            </div>
            <div class="field">
              <label for="pw">Password</label>
              <input id="pw" type="password" formControlName="password" autocomplete="new-password"/>
              @if (f.controls.password.touched && f.controls.password.invalid) {<div class="err">At least 8 characters</div>}
            </div>
            <div class="field">
              <label for="cp">Confirm password</label>
              <input id="cp" type="password" formControlName="confirm_password" autocomplete="new-password"/>
              @if (f.controls.confirm_password.touched && f.controls.confirm_password.value !== f.controls.password.value) {<div class="err">Passwords do not match</div>}
            </div>
            <label style="display:flex;gap:8px;align-items:flex-start;font-weight:500;font-size:12.5px;line-height:1.5">
              <input type="checkbox" formControlName="accept_terms" style="margin-top:2px"/>
              <span>I agree to the Terms &amp; Conditions and the privacy policy.</span>
            </label>
            @if (f.controls.accept_terms.touched && !f.controls.accept_terms.value) {<div class="err">You must accept the terms</div>}
            <button class="btn block lg" style="margin-top:16px" [disabled]="busy()">
              @if (busy()) {<span class="spinner"></span> Creating account…} @else {Create account →}
            </button>
          </form>

          <p class="auth-alt">Already have an account? <a routerLink="/login">Login</a></p>
        </div>
      </div>
    </div>
  </div>
  `,
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);
  busy = signal(false);
  f = this.fb.nonNullable.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirm_password: ['', Validators.required],
    accept_terms: [false],
  });

  submit() {
    this.f.markAllAsTouched();
    const v = this.f.getRawValue();
    if (this.f.invalid || v.password !== v.confirm_password || !v.accept_terms) return;
    this.busy.set(true);
    this.auth.register(v).subscribe({
      next: () => { this.toast.ok('Account created'); this.router.navigateByUrl('/account'); },
      error: e => { this.busy.set(false); this.toast.err(errText(e, 'Registration failed')); },
    });
  }
}

@Component({
  selector: 'app-forgot',
  imports: [RouterLink],
  template: `
  <div class="auth-shell">
    <aside class="auth-aside">
      <span class="badge">Account help</span>
      <h2 style="margin-top:18px">Locked out? We can help.</h2>
      <p>Password reset is not automated yet. Contact support with the email address on your account and we’ll help you regain access.</p>
      <div class="auth-points">
        <div><i>✉</i><span>Include the email address you registered with.</span></div>
        <div><i>⏱</i><span>We usually respond within one working day.</span></div>
      </div>
    </aside>
    <div class="auth-main">
      <div class="auth-card">
        <div class="card">
          <span class="eyebrow">Account help</span>
          <h1>Forgot password</h1>
          <p class="lead">Automated reset isn’t available yet — the backend has no reset endpoint.</p>
          <div class="notice">Please <a routerLink="/contact">contact support</a> with the email address on your account. We’ll verify ownership and help you sign back in.</div>
          <a class="btn block" routerLink="/login" style="margin-top:18px">Back to login</a>
          <p class="auth-alt">New here? <a routerLink="/register">Create an account</a></p>
        </div>
      </div>
    </div>
  </div>
  `,
})
export class Forgot {}
