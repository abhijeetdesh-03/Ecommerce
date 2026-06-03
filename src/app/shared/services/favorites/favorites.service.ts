import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Product } from '../../models/product';
import { PRODUCTS } from '../../data/products';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private authService = inject(AuthService);

  favoriteProducts = signal<Product[]>([]);

  constructor() {
    // Sync favorites with login state
    effect(() => {
      if (this.authService.isLoggedIn()) {
        this.favoriteProducts.set([
          PRODUCTS[1],
          PRODUCTS[3]
        ]);
      } else {
        this.favoriteProducts.set([]);
      }
    });
  }

  toggleFavorite(product: Product) {
    const current = this.favoriteProducts();
    const exists = current.some(p => p.id === product.id);

    if (exists) {
      this.favoriteProducts.set(current.filter(p => p.id !== product.id));
    } else {
      this.favoriteProducts.set([...current, product]);
    }
  }

  isFavorite(productId: number): boolean {
    return this.favoriteProducts().some(p => p.id === productId);
  }

  itemCount = computed(() => {
    return this.favoriteProducts().length;
  });
}
