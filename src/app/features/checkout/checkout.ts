import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../shared/models/product';
import { PRODUCTS } from '../../shared/data/products';
import { Loader as LoaderService } from '../../shared/services/loader/loader';
import { CartService } from '../../shared/services/cart/cart.service';

interface CheckoutItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private loaderService = inject(LoaderService);
  private cartService = inject(CartService);

  checkoutItems = signal<CheckoutItem[]>([]);
  isDirectCheckout = false;

  shippingCost = signal<number>(0);
  activeShipping = signal<'standard' | 'express' | 'overnight'>('standard');

  get subtotal(): number {
    return this.checkoutItems().reduce((acc, item) => acc + (item.product.salePrice * item.quantity), 0);
  }

  get shipping(): number {
    return this.shippingCost();
  }

  get tax(): number {
    return this.subtotal * 0.08; // 8% tax
  }

  get total(): number {
    return this.subtotal + this.shipping + this.tax;
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const prodId = Number(params['productId']);
      const qty = Number(params['quantity']) || 1;
      
      if (prodId) {
        this.isDirectCheckout = true;
        const foundProduct = PRODUCTS.find(p => p.id === prodId);
        if (foundProduct) {
          this.checkoutItems.set([{ product: foundProduct, quantity: qty }]);
        } else {
          this.router.navigate(['/']);
        }
      } else {
        this.isDirectCheckout = false;
        const items = this.cartService.cartItems();
        if (items && items.length > 0) {
          this.checkoutItems.set(items.map(item => ({ product: item.product, quantity: item.quantity })));
        } else {
          // Redirect if cart is empty
          this.router.navigate(['/']);
        }
      }
    });
  }

  setShipping(method: 'standard' | 'express' | 'overnight', cost: number) {
    this.activeShipping.set(method);
    this.shippingCost.set(cost);
  }

  placeOrder() {
    this.loaderService.show();
    setTimeout(() => {
      this.loaderService.hide();
      alert('Order placed successfully! Thank you for shopping with LUXE.');
      
      if (!this.isDirectCheckout) {
        this.cartService.clearCart();
      }
      
      this.router.navigate(['/']);
    }, 1500);
  }
}
