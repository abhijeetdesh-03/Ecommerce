import { Component, inject } from '@angular/core';
import { FavoritesService } from '../../shared/services/favorites/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: false,
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss'
})
export class Favorites {
  favoritesService = inject(FavoritesService);

  get favoriteProducts() {
    return this.favoritesService.favoriteProducts();
  }

  removeFavorite(productId: number) {
    const prod = this.favoriteProducts.find(p => p.id === productId);
    if (prod) {
      this.favoritesService.toggleFavorite(prod);
    }
  }
}
