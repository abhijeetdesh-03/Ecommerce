import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../shared/services/cart/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {
  cartService = inject(CartService);
  private router = inject(Router);

  get cartItems() {
    return this.cartService.cartItems();
  }

  get subtotal(): number {
    return this.cartService.subtotal();
  }

  get shipping(): number {
    return this.cartService.shipping();
  }

  get tax(): number {
    return this.cartService.tax();
  }

  get total(): number {
    return this.cartService.total();
  }

  updateQuantity(index: number, change: number) {
    const item = this.cartItems[index];
    if (item) {
      this.cartService.updateQuantity(item.product.id, change);
    }
  }

  removeItem(index: number) {
    const item = this.cartItems[index];
    if (item) {
      this.cartService.removeItem(item.product.id);
    }
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }
}
