import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Auth } from '../../../core/services';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  registerForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), this.passwordStrengthValidator]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordStrengthValidator(control: AbstractControl): { [key: string]: any } | null {
    const value = control.value;
    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecial = /[#?!@$%^&*-]/.test(value);

    const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecial;
    return !passwordValid ? { invalidPassword: true } : null;
  }

  passwordMatchValidator(group: AbstractControl): { [key: string]: any } | null {
    const password = group.get('password');
    const confirmPassword = group.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';

      const { username, email, password } = this.registerForm.value;

      this.auth.register({ username, email, password }).subscribe({
        next: () => {
          // Auto-login after successful registration
          this.auth.login({ email, password }).subscribe({
            next: (loginResponse) => {
              this.isSubmitting = false;
              if (loginResponse && loginResponse.token) {
                this.auth.setToken(loginResponse.token);
                // The auth service has an initialize method, but we can set it directly
                this.auth.setCurrentUser({
                  id: loginResponse.id?.toString() || '1',
                  username: loginResponse.username,
                  email: loginResponse.email,
                  role: loginResponse.role || 'USER'
                });
                
                // Redirect based on role: Admin to /admin, User to landing page (/)
                if (loginResponse.role === 'ADMIN') {
                  this.router.navigate(['/admin']);
                } else {
                  this.router.navigate(['/']);
                }
              } else {
                this.router.navigate(['/login']);
              }
            },
            error: (loginError) => {
              this.isSubmitting = false;
              // If auto-login fails, redirect to login page
              this.router.navigate(['/login']);
            }
          });
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = error.error?.error || error.message || 'Registration failed. Please try again.';
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const control = this.registerForm.get(fieldName);
    if (control && control.errors && control.touched) {
      if (control.errors['required']) return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      if (control.errors['email']) return 'Please enter a valid email address';
      if (control.errors['minlength']) return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors['minlength'].requiredLength} characters`;
      if (control.errors['invalidPassword']) return 'Password must contain uppercase, lowercase, number, and special character';
      if (control.errors['passwordMismatch']) return 'Passwords do not match';
    }
    return '';
  }
}