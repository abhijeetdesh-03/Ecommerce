import { Component, inject, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { Loader as LoaderService } from '../../services/loader/loader';
import { CartService } from '../../services/cart/cart.service';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { Theme } from '../../services/theme/theme';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private authService = inject(AuthService);
  private router = inject(Router);
  private loaderService = inject(LoaderService);
  private cartService = inject(CartService);
  private favoritesService = inject(FavoritesService);
  private themeService = inject(Theme);

  isLoggedIn = computed(() => this.authService.isLoggedIn());
  currentUser = computed(() => this.authService.currentUser());
  showUserDropdown = false;

  cartCount = computed(() => this.cartService.itemCount());
  favoritesCount = computed(() => this.favoritesService.itemCount());
  isDarkMode = computed(() => this.themeService.isDarkMode());

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  submitSearch(query: string) {
    if (query && query.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: query.trim() } });
    }
  }

  onFavoriteClick() {
    if (this.isLoggedIn()) {
      this.router.navigate(['/favorites']);
    } else {
      this.authService.openAuthModal('login', '/favorites');
    }
  }

  onCartClick() {
    if (this.isLoggedIn()) {
      this.router.navigate(['/cart']);
    } else {
      this.authService.openAuthModal('login', '/cart');
    }
  }

  onUserClick() {
    if (this.isLoggedIn()) {
      this.showUserDropdown = !this.showUserDropdown;
    } else {
      this.authService.openAuthModal('login');
    }
  }

  logout() {
    console.log('[Navbar] logout clicked, showing loader');
    this.loaderService.show();
    setTimeout(() => {
      try {
        console.log('[Navbar] calling authService.logout()');
        this.authService.logout();
        console.log('[Navbar] authService.logout() completed successfully');
      } catch (error) {
        console.error('[Navbar] error in authService.logout():', error);
      } finally {
        console.log('[Navbar] hiding loader');
        this.loaderService.hide();
        this.showUserDropdown = false;
      }
    }, 800);
  }
}
