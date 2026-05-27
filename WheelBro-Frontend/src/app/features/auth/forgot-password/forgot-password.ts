import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../../core/services';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="auth-page">
      <div class="gradient-bg"></div>
      
      <div class="auth-card">
        <div class="auth-header">
          <div class="logo">
            <span class="icon">🎡</span>
            <span class="text">WheelBro</span>
          </div>
          <h2>Reset Password</h2>
          <p class="step-label">Step 1 of 2</p>
          <p>Enter your email to receive a secure recovery OTP</p>
        </div>

        <form class="auth-form" [formGroup]="forgotForm" (ngSubmit)="onSendOtp()">
          <div class="form-group">
            <label for="email">User Email</label>
            <div class="input-wrapper">
              <i class="fa-regular fa-envelope"></i>
              <input type="email" id="email" formControlName="email" placeholder="e.g. admin@wheelbro.com">
            </div>
            <div class="error-message" *ngIf="forgotForm.get('email')?.touched && forgotForm.get('email')?.errors?.['email']">
              Please enter a valid email address
            </div>
          </div>

          <div class="error-message global" *ngIf="errorMessage">{{ errorMessage }}</div>

          <button type="submit" class="auth-btn" [disabled]="isSubmitting || forgotForm.invalid">
            <span *ngIf="isSubmitting"><i class="fa-solid fa-circle-notch fa-spin"></i> Preparing OTP...</span>
            <span *ngIf="!isSubmitting">Send Reset Identity OTP</span>
          </button>
        </form>

        <div class="auth-footer">
          <p>Remembered your password? <a routerLink="/login">Back to Login</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      overflow: hidden;
      position: relative;
      font-family: 'Inter', sans-serif;
    }

    .gradient-bg {
      position: absolute;
      width: 800px;
      height: 800px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.08) 30%, rgba(15, 23, 42, 0) 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 0;
      animation: pulseBG 10s ease-in-out infinite alternate;
    }

    @keyframes pulseBG {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
      100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
    }

    .auth-card {
      background: rgba(30, 41, 59, 0.7);
      backdrop-filter: blur(25px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 32px;
      padding: 4rem 3.5rem;
      width: 100%;
      max-width: 480px;
      z-index: 1;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
      animation: entrance 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes entrance {
      from { opacity: 0; transform: scale(0.98) translateY(30px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    .logo { display: flex; align-items: center; justify-content: center; gap: 0.6rem; margin-bottom: 2.5rem; }
    .logo .icon { font-size: 2.5rem; }
    .logo .text { font-size: 2rem; font-weight: 800; color: #fff; letter-spacing: -1px; }

    .auth-header { text-align: center; margin-bottom: 2.5rem; }
    .auth-header h2 { color: #fff; font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
    .auth-header p { color: #94a3b8; font-size: 1rem; }
    .step-label { color: #6366f1; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem !important; margin-bottom: 0.5rem; }

    .form-group { margin-bottom: 1.8rem; }
    .form-group label { display: block; color: #e2e8f0; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; }
    
    .input-wrapper { position: relative; }
    .input-wrapper i { position: absolute; left: 1.2rem; top: 50%; transform: translateY(-50%); color: #475569; font-size: 1.1rem; }
    
    input {
      width: 100%;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 1.1rem 1.1rem 1.1rem 3.2rem;
      color: #fff;
      font-size: 1rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    input:focus { outline: none; border-color: #6366f1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2); background: rgba(15, 23, 42, 0.9); }

    .error-message { color: #f87171; font-size: 0.85rem; margin-top: 0.6rem; font-weight: 500; }
    .error-message.global { text-align: center; margin-bottom: 1.5rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px; }

    .auth-btn {
      width: 100%;
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: #fff;
      border: none;
      padding: 1.2rem;
      border-radius: 18px;
      font-size: 1.1rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.8rem;
    }

    .auth-btn:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 15px 30px -8px rgba(99, 102, 241, 0.6); }
    .auth-btn:active:not(:disabled) { transform: translateY(-1px); }
    .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; filter: grayscale(0.5); }

    .auth-footer { text-align: center; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(255, 255, 255, 0.05); }
    .auth-footer p { color: #64748b; font-size: 0.95rem; }
    .auth-footer a { color: #6366f1; text-decoration: none; font-weight: 700; transition: all 0.3s; }
    .auth-footer a:hover { color: #818cf8; text-shadow: 0 0 15px rgba(99, 102, 241, 0.4); }
  `]
})
export class ForgotPassword {
  forgotForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSendOtp() {
    if (this.forgotForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.auth.forgotPassword(this.forgotForm.value.email).subscribe({
        next: () => {
          this.isSubmitting = false;
          // Standard real-world flow: Redirect to the reset page
          this.router.navigate(['/reset-password']);
        },
        error: (err) => {
          this.isSubmitting = false;
          this.errorMessage = err.error?.error || 'Something went wrong. Please try again.';
        }
      });
    }
  }
}
