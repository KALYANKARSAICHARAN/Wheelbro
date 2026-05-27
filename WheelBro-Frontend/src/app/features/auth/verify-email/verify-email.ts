import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../../../core/services';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="verify-page">
      <div class="gradient-bg"></div>
      
      <div class="verify-card" [ngClass]="status">
        <!-- Logo -->
        <div class="logo">
          <span class="icon">🎡</span>
          <span class="text">WheelBro</span>
        </div>

        <!-- 🚀 VERIFYING STATE -->
        <div *ngIf="status === 'verifying'" class="content-wrapper">
          <div class="spinner-container">
            <div class="spinner"></div>
          </div>
          <h2>Verifying Identity</h2>
          <p>Please wait while we secure your account...</p>
        </div>

        <!-- ✅ SUCCESS STATE -->
        <div *ngIf="status === 'success'" class="content-wrapper">
          <div class="success-icon-container">
            <div class="success-pulse"></div>
            <div class="checkmark-circle">
              <div class="checkmark draw"></div>
            </div>
          </div>
          <h2 class="success-title">Email Verified!</h2>
          <p class="success-text">Your account is now ready to explore the premium world of WheelBro.</p>
          
          <div class="redirect-box">
            <p>Redirecting to profile in <strong>{{ countdown }}</strong>s</p>
            <div class="progress-bar">
              <div class="progress-fill" [style.width.%]="(countdown / 3) * 100"></div>
            </div>
          </div>

          <button class="action-btn" routerLink="/profile">Access Dashboard Now</button>
        </div>

        <!-- ❌ ERROR STATE -->
        <div *ngIf="status === 'error'" class="content-wrapper">
          <div class="error-icon">❌</div>
          <h2 class="error-title">Verification Failed</h2>
          <p class="error-text">{{ errorMessage }}</p>
          <div class="error-actions">
            <button class="action-btn secondary" routerLink="/register">Try Registering Again</button>
            <button class="text-link" routerLink="/login">Back to Login</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .verify-page {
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
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(15, 23, 42, 0) 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 0;
    }

    .verify-card {
      background: rgba(30, 41, 59, 0.7);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 3rem;
      width: 100%;
      max-width: 450px;
      text-align: center;
      z-index: 1;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 2rem;
    }

    .logo .icon { font-size: 2rem; }
    .logo .text { font-size: 1.5rem; font-weight: 800; color: #fff; letter-spacing: -1px; }

    h2 { color: #fff; font-size: 1.75rem; font-weight: 700; margin-bottom: 1rem; }
    p { color: #94a3b8; line-height: 1.6; }

    /* 🚀 LOADING SPINNER */
    .spinner-container { margin: 2rem 0; }
    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(99, 102, 241, 0.1);
      border-top-color: #6366f1;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* ✅ SUCCESS ANIMATION */
    .success-icon-container {
      position: relative;
      width: 100px;
      height: 100px;
      margin: 0 auto 2rem;
    }

    .success-pulse {
      position: absolute;
      width: 100%;
      height: 100%;
      background: #10b981;
      border-radius: 50%;
      opacity: 0.2;
      animation: pulse 2s infinite;
    }

    .checkmark-circle {
      width: 100px;
      height: 100px;
      position: relative;
      display: inline-block;
      vertical-align: top;
      border-radius: 50%;
      border: 4px solid #10b981;
      background: rgba(16, 185, 129, 0.1);
    }

    .checkmark.draw:after {
      animation-duration: 800ms;
      animation-timing-function: ease;
      animation-name: checkmark;
      transform: scaleX(-1) rotate(135deg);
    }

    .checkmark:after {
      opacity: 1;
      height: 45px;
      width: 22px;
      transform-origin: left top;
      border-right: 4px solid #10b981;
      border-top: 4px solid #10b981;
      content: '';
      left: 20px;
      top: 50px;
      position: absolute;
    }

    @keyframes checkmark {
      0% { height: 0; width: 0; opacity: 1; }
      20% { height: 0; width: 22px; opacity: 1; }
      40% { height: 45px; width: 22px; opacity: 1; }
      100% { height: 45px; width: 22px; opacity: 1; }
    }

    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.2; }
      70% { transform: scale(1.5); opacity: 0; }
      100% { transform: scale(1.5); opacity: 0; }
    }

    /* 📊 REDIRECT BOX */
    .redirect-box {
      margin-top: 2rem;
      padding: 1.5rem;
      background: rgba(0, 0, 0, 0.2);
      border-radius: 16px;
    }
    .redirect-box p { font-size: 0.875rem; margin-bottom: 0.75rem; }
    .progress-bar { height: 4px; background: rgba(255, 255, 255, 0.05); border-radius: 10px; overflow: hidden; }
    .progress-fill { height: 100%; background: #6366f1; transition: width 0.1s linear; }

    /* ❌ ERROR STATE */
    .error-icon { font-size: 4rem; margin-bottom: 1.5rem; }
    .error-title { color: #ef4444; }
    .error-actions { display: flex; flex-direction: column; gap: 1rem; margin-top: 2rem; }

    /* 🔘 BUTTONS */
    .action-btn {
      width: 100%;
      background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
      color: #fff;
      border: none;
      padding: 1rem;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 1rem;
    }
    .action-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4); }
    
    .action-btn.secondary { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); }
    .action-btn.secondary:hover { background: rgba(255, 255, 255, 0.1); }

    .text-link { background: none; border: none; color: #94a3b8; cursor: pointer; text-decoration: underline; font-size: 0.875rem; }
  `]
})
export class VerifyEmail implements OnInit {
  status: 'verifying' | 'success' | 'error' = 'verifying';
  errorMessage = '';
  countdown = 3;

  constructor(
    private route: ActivatedRoute,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.status = 'error';
      this.errorMessage = 'Missing verification token.';
      return;
    }

    this.auth.verifyEmail(token).subscribe({
      next: () => {
        this.status = 'success';
        this.startCountdown();
      },
      error: (err) => {
        this.status = 'error';
        this.errorMessage = err.error?.error || 'The verification link is invalid or has expired.';
      }
    });
  }

  startCountdown() {
    const interval = setInterval(() => {
      this.countdown -= 0.1;
      if (this.countdown <= 0) {
        clearInterval(interval);
        this.router.navigate(['/profile']);
      }
    }, 100);
  }
}
