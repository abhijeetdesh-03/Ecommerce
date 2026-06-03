import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart/cart.service';
import { FavoritesService } from '../../services/favorites/favorites.service';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  @Input() product!: Product;

  private cartService = inject(CartService);
  private favoritesService = inject(FavoritesService);
  private authService = inject(AuthService);
  private router = inject(Router);

  get isFavorite(): boolean {
    if (!this.product) return false;
    return this.favoritesService.isFavorite(this.product.id);
  }

  toggleFavorite(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    
    if (!this.authService.isLoggedIn()) {
      // Redirect to login page and return back to current page
      this.authService.openAuthModal('login', this.router.url);
      return;
    }

    this.favoritesService.toggleFavorite(this.product);
  }

  addToCart(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.authService.isLoggedIn()) {
      // Redirect to login page and return back to current page
      this.authService.openAuthModal('login', this.router.url);
      return;
    }

    this.cartService.addToCart(this.product, 1);
  }
}
