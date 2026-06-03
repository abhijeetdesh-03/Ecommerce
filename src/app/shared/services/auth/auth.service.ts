import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  currentUser = signal<User | null>(null);
  isLoggedIn = computed(() => this.currentUser() !== null);

  showAuthModal = signal<boolean>(false);
  authModalTab = signal<'login' | 'signup'>('login');
  redirectUrl = signal<string | null>(null);

  constructor() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        this.currentUser.set(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
  }

  login(email: string, password?: string): boolean {
    if (!email) return false;
    // Simulate login
    const name = email.split('@')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const user: User = {
      name: formattedName,
      email: email,
      phone: '1234567890',
      token: 'mock-jwt-token-xyz-123'
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.set(user);
    
    // Navigate to redirectUrl if set, otherwise go home
    this.showAuthModal.set(false);
    const url = this.redirectUrl();
    if (url) {
      this.router.navigateByUrl(url);
      this.redirectUrl.set(null);
    } else {
      this.router.navigate(['/']);
    }
    return true;
  }

  signup(name: string, email: string, phone: string, password?: string): boolean {
    if (!email || !name) return false;
    // Simulate signup
    const user: User = {
      name: name,
      email: email,
      phone: phone,
      token: 'mock-jwt-token-xyz-123'
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.set(user);
    
    // Navigate to redirectUrl if set, otherwise go home
    this.showAuthModal.set(false);
    const url = this.redirectUrl();
    if (url) {
      this.router.navigateByUrl(url);
      this.redirectUrl.set(null);
    } else {
      this.router.navigate(['/']);
    }
    return true;
  }

  logout() {
    console.log('[AuthService] logging out user');
    try {
      localStorage.removeItem('user');
      this.currentUser.set(null);
      this.router.navigate(['/']).then(
        success => console.log('[AuthService] redirect navigation success:', success),
        err => console.error('[AuthService] redirect navigation error:', err)
      );
    } catch (e) {
      console.error('[AuthService] logout error:', e);
      throw e;
    }
  }

  openAuthModal(tab: 'login' | 'signup' = 'login', redirectUrl: string | null = null) {
    this.authModalTab.set(tab);
    this.redirectUrl.set(redirectUrl);
    this.router.navigate(['/auth']);
  }

  closeAuthModal() {
    this.showAuthModal.set(false);
    this.redirectUrl.set(null);
    this.router.navigate(['/']);
  }
}
