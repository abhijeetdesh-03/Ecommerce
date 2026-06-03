import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { AuthService } from '../../shared/services/auth/auth.service';
import { Loader as LoaderService } from '../../shared/services/loader/loader';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
  @Input() isModal = false;
  @Output() close = new EventEmitter<void>();

  authService = inject(AuthService);
  private loaderService = inject(LoaderService);

  // Form fields
  loginEmail = '';
  loginPassword = '';
  
  signupName = '';
  signupEmail = '';
  signupPhone = '';
  signupPassword = '';
  signupConfirmPassword = '';

  // Error/Success messages
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  // Password toggle
  showPassword = false;

  get activeTab() {
    return this.authService.authModalTab();
  }

  setTab(tab: 'login' | 'signup') {
    this.authService.authModalTab.set(tab);
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    this.errorMessage.set(null);
    if (!this.loginEmail || !this.loginPassword) {
      this.errorMessage.set('Please fill out all fields.');
      return;
    }

    this.loaderService.show();
    setTimeout(() => {
      const success = this.authService.login(this.loginEmail, this.loginPassword);
      this.loaderService.hide();
      if (success) {
        this.successMessage.set('Logged in successfully!');
        this.close.emit();
      } else {
        this.errorMessage.set('Invalid credentials.');
      }
    }, 1200);
  }

  onSignup() {
    this.errorMessage.set(null);
    if (!this.signupName || !this.signupEmail || !this.signupPhone || !this.signupPassword || !this.signupConfirmPassword) {
      this.errorMessage.set('Please fill out all fields.');
      return;
    }

    if (this.signupPassword !== this.signupConfirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    this.loaderService.show();
    setTimeout(() => {
      const success = this.authService.signup(
        this.signupName,
        this.signupEmail,
        this.signupPhone,
        this.signupPassword
      );
      this.loaderService.hide();
      if (success) {
        this.successMessage.set('Account created successfully!');
        this.close.emit();
      } else {
        this.errorMessage.set('Failed to create account. Please try again.');
      }
    }, 1500);
  }

  closeModal() {
    this.authService.closeAuthModal();
    this.close.emit();
  }
}

