import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth, User } from '../../../core/services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';

      const { email, password, rememberMe } = this.loginForm.value;

      this.auth.login({ email, password, rememberMe }).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          if (response.token) {
            this.auth.setToken(response.token);
            const user: User = {
              id: response.id?.toString() || '1',
              username: response.username || email.split('@')[0],
              email: response.email || email,
              role: response.role || 'USER'
            };
            this.auth.setCurrentUser(user);
            
            // Redirect based on role: Admin to /admin, User to landing page (/)
            if (user.role === 'ADMIN') {
              this.router.navigate(['/admin']);
            } else {
              this.router.navigate(['/']);
            }
          } else {
            this.errorMessage = response.error || 'Login failed.';
          }
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = error.error?.error || 'Login failed. Please check your credentials.';
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const control = this.loginForm.get(fieldName);
    if (control && control.errors && control.touched) {
      if (control.errors['required']) return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      if (control.errors['email']) return 'Please enter a valid email address';
    }
    return '';
  }
}
