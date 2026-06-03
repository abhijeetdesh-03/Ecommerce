import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Product } from '../../models/product';
import { PRODUCTS } from '../../data/products';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private authService = inject(AuthService);

  cartItems = signal<{ product: Product, quantity: number }[]>([]);

  constructor() {
    // Sync cart items with login state
    effect(() => {
      if (this.authService.isLoggedIn()) {
        this.cartItems.set([
          { product: PRODUCTS[0], quantity: 1 },
          { product: PRODUCTS[4], quantity: 2 },
          { product: PRODUCTS[5], quantity: 1 }
        ]);
      } else {
        this.cartItems.set([]);
      }
    });
  }

  addToCart(product: Product, quantity = 1) {
    const current = this.cartItems();
    const existingIndex = current.findIndex(item => item.product.id === product.id);

    if (existingIndex > -1) {
      const updated = [...current];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItems.set(updated);
    } else {
      this.cartItems.set([...current, { product, quantity }]);
    }
  }

  updateQuantity(productId: number, change: number) {
    const current = this.cartItems();
    const existingIndex = current.findIndex(item => item.product.id === productId);

    if (existingIndex > -1) {
      const updated = [...current];
      const newQty = updated[existingIndex].quantity + change;
      if (newQty <= 0) {
        this.removeItem(productId);
      } else {
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty
        };
        this.cartItems.set(updated);
      }
    }
  }

  removeItem(productId: number) {
    this.cartItems.set(this.cartItems().filter(item => item.product.id !== productId));
  }

  clearCart() {
    this.cartItems.set([]);
  }

  subtotal = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + (item.product.salePrice * item.quantity), 0);
  });

  shipping = computed(() => {
    const sub = this.subtotal();
    if (sub === 0) return 0;
    return sub > 200 ? 0 : 15.00;
  });

  tax = computed(() => {
    return this.subtotal() * 0.08;
  });

  total = computed(() => {
    return this.subtotal() + this.shipping() + this.tax();
  });

  itemCount = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  });
}
