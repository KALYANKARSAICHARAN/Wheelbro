import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../../core/services';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="auth-page">
      <div class="gradient-bg"></div>
      
      <div class="auth-card" [ngClass]="status">
        <div class="auth-header">
          <div class="logo" routerLink="/">
            <span class="icon">🎡</span>
            <span class="text">WheelBro</span>
          </div>
          
          <div *ngIf="status === 'input'">
            <h2>Set New Password</h2>
            <p class="step-label">Step 2 of 2</p>
            <p>Verification successful! Enter your OTP and new password below.</p>
          </div>

          <div *ngIf="status === 'success'">
            <h2 class="success-title">Success!</h2>
            <p>Your password has been securely reset.</p>
          </div>

          <div *ngIf="status === 'error'">
            <h2 class="error-title">Reset Failed</h2>
            <p>We couldn't verify your request.</p>
          </div>
        </div>

        <!-- 📝 INPUT STATE -->
        <form *ngIf="status === 'input'" class="auth-form" [formGroup]="resetForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="otp">Reset OTP (6-Digits)</label>
            <div class="input-wrapper">
              <i class="fa-solid fa-key"></i>
              <input type="text" id="otp" formControlName="otp" placeholder="123456" maxlength="6">
            </div>
            <div class="error-message" *ngIf="resetForm.get('otp')?.touched && resetForm.get('otp')?.invalid">
              OTP must be exactly 6 digits
            </div>
          </div>

          <div class="form-group">
            <label for="newPassword">New Secure Password</label>
            <div class="input-wrapper">
              <i class="fa-solid fa-shield-halved"></i>
              <input type="password" id="newPassword" formControlName="newPassword" placeholder="Minimum 8 characters">
            </div>
            <div class="error-message" *ngIf="resetForm.get('newPassword')?.touched && resetForm.get('newPassword')?.invalid">
              Password must be at least 8 characters
            </div>
          </div>

          <div class="error-message global" *ngIf="errorMessage">{{ errorMessage }}</div>

          <button type="submit" class="auth-btn" [disabled]="isSubmitting || resetForm.invalid">
            <span *ngIf="isSubmitting"><i class="fa-solid fa-circle-notch fa-spin"></i> Finalizing...</span>
            <span *ngIf="!isSubmitting">Finalize Password Reset</span>
          </button>
        </form>

        <!-- ✅ SUCCESS STATE -->
        <div *ngIf="status === 'success'" class="content-wrapper">
          <div class="success-icon-container">
            <div class="success-pulse"></div>
            <div class="checkmark-circle">
              <div class="checkmark draw"></div>
            </div>
          </div>
          
          <div class="redirect-box">
            <p>Redirecting to login in <strong>{{ countdown }}</strong>s</p>
            <div class="progress-bar">
              <div class="progress-fill" [style.width.%]="(countdown / 3) * 100"></div>
            </div>
          </div>

          <button class="auth-btn" routerLink="/login">Back to Login Now</button>
        </div>

        <!-- ❌ ERROR STATE -->
        <div *ngIf="status === 'error'" class="content-wrapper">
          <div class="error-icon">⚠️</div>
          <p class="error-text">{{ errorMessage }}</p>
          <div class="error-actions">
            <button class="auth-btn secondary" (click)="retry()">Try Again</button>
            <button class="text-link" routerLink="/forgot-password">Request New OTP</button>
          </div>
        </div>

        <div *ngIf="status === 'input'" class="auth-footer">
          <p>Didn't receive an email? <a routerLink="/forgot-password">Resend OTP</a></p>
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
      background: radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, rgba(99, 102, 241, 0.08) 30%, rgba(15, 23, 42, 0) 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 0;
      animation: pulseBG 12s ease-in-out infinite alternate;
    }

    @keyframes pulseBG {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
      100% { transform: translate(-50%, -50%) scale(1.15); opacity: 1; }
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
      text-align: center;
    }

    @keyframes entrance {
      from { opacity: 0; transform: scale(0.98) translateY(30px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    .logo { display: flex; align-items: center; justify-content: center; gap: 0.6rem; margin-bottom: 2.5rem; cursor: pointer; }
    .logo .icon { font-size: 2.5rem; }
    .logo .text { font-size: 2rem; font-weight: 800; color: #fff; letter-spacing: -1px; }

    .auth-header { margin-bottom: 2.5rem; }
    .auth-header h2 { color: #fff; font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
    .auth-header p { color: #94a3b8; font-size: 1rem; }
    .step-label { color: #a855f7; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem !important; margin-bottom: 0.5rem; }

    .form-group { margin-bottom: 1.8rem; text-align: left; }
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

    input:focus { outline: none; border-color: #a855f7; box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.2); background: rgba(15, 23, 42, 0.9); }

    .error-message { color: #f87171; font-size: 0.85rem; margin-top: 0.6rem; font-weight: 500; text-align: left; }
    .error-message.global { text-align: center; margin-bottom: 1.5rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px; }

    .auth-btn {
      width: 100%;
      background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%);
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

    .auth-btn:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 15px 30px -8px rgba(168, 85, 247, 0.6); }
    .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; filter: grayscale(0.5); }
    .auth-btn.secondary { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); margin-bottom: 1rem; }
    .auth-btn.secondary:hover { background: rgba(255, 255, 255, 0.1); }

    .auth-footer { text-align: center; margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid rgba(255, 255, 255, 0.05); }
    .auth-footer p { color: #64748b; font-size: 0.95rem; }
    .auth-footer a { color: #a855f7; text-decoration: none; font-weight: 700; transition: all 0.3s; }
    .auth-footer a:hover { color: #c084fc; text-shadow: 0 0 15px rgba(168, 85, 247, 0.4); }

    /* ✅ SUCCESS ANIMATION */
    .success-icon-container { position: relative; width: 100px; height: 100px; margin: 0 auto 2.5rem; }
    .success-pulse { position: absolute; width: 100%; height: 100%; background: #10b981; border-radius: 50%; opacity: 0.2; animation: pulse 2s infinite; }
    .checkmark-circle { width: 100px; height: 100px; position: relative; border-radius: 50%; border: 4px solid #10b981; background: rgba(16, 185, 129, 0.1); }
    .checkmark.draw:after { animation-duration: 800ms; animation-timing-function: ease; animation-name: checkmark; transform: scaleX(-1) rotate(135deg); }
    .checkmark:after { opacity: 1; height: 45px; width: 22px; transform-origin: left top; border-right: 4px solid #10b981; border-top: 4px solid #10b981; content: ''; left: 20px; top: 50px; position: absolute; }
    @keyframes checkmark { 0% { height: 0; width: 0; opacity: 1; } 20% { height: 0; width: 22px; opacity: 1; } 40% { height: 45px; width: 22px; opacity: 1; } 100% { height: 45px; width: 22px; opacity: 1; } }
    @keyframes pulse { 0% { transform: scale(1); opacity: 0.2; } 70% { transform: scale(1.5); opacity: 0; } 100% { transform: scale(1.5); opacity: 0; } }

    .redirect-box { margin-bottom: 2.5rem; padding: 1.5rem; background: rgba(0, 0, 0, 0.2); border-radius: 20px; }
    .redirect-box p { font-size: 0.9rem; margin-bottom: 1rem; color: #e2e8f0; }
    .progress-bar { height: 6px; background: rgba(255, 255, 255, 0.05); border-radius: 10px; overflow: hidden; }
    .progress-fill { height: 100%; background: #a855f7; transition: width 0.1s linear; }

    .error-icon { font-size: 4rem; margin-bottom: 1.5rem; }
    .error-title { color: #f87171 !important; }
    .error-text { color: #94a3b8; margin-bottom: 2rem; }
    .text-link { background: none; border: none; color: #64748b; cursor: pointer; text-decoration: underline; font-size: 0.9rem; font-weight: 500; }
  `]
})
export class ResetPassword {
  status: 'input' | 'success' | 'error' = 'input';
  resetForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  countdown = 3;

  constructor(private fb: FormBuilder, private auth: Auth, private router: Router) {
    this.resetForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      newPassword: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit() {
    if (this.resetForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.auth.resetPassword(this.resetForm.value).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.status = 'success';
          this.startCountdown();
        },
        error: (err) => {
          this.isSubmitting = false;
          this.status = 'error';
          this.errorMessage = err.error?.error || 'Invalid OTP or session expired.';
        }
      });
    }
  }

  retry() {
    this.status = 'input';
    this.errorMessage = '';
  }

  private startCountdown() {
    const interval = setInterval(() => {
      this.countdown -= 1;
      if (this.countdown <= 0) {
        clearInterval(interval);
        this.router.navigate(['/login']);
      }
    }, 1000);
  }
}
