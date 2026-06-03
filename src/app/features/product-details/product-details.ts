import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../shared/models/product';
import { PRODUCTS } from '../../shared/data/products';
import { CartService } from '../../shared/services/cart/cart.service';
import { AuthService } from '../../shared/services/auth/auth.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);
  private authService = inject(AuthService);

  product = signal<Product | null>(null);
  quantity = 1;
  activeTab = 'desc';
  relatedProducts: Product[] = [];

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      const foundProduct = PRODUCTS.find(p => p.id === id);
      
      if (foundProduct) {
        this.product.set(foundProduct);
        this.quantity = 1;
        this.activeTab = 'desc';
        // Mock related products (filter out current product and select 4 items)
        this.relatedProducts = PRODUCTS.filter(p => p.id !== id).slice(0, 4);
      } else {
        this.product.set(null);
      }
    });
  }

  increaseQty() {
    this.quantity++;
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    const prod = this.product();
    if (prod) {
      if (!this.authService.isLoggedIn()) {
        this.authService.openAuthModal('login', this.router.url);
        return;
      }
      this.cartService.addToCart(prod, this.quantity);
      alert(`Added ${this.quantity} item(s) of "${prod.name}" to cart!`);
    }
  }

  buyNow() {
    const prod = this.product();
    if (prod) {
      if (!this.authService.isLoggedIn()) {
        this.authService.openAuthModal('login', this.router.url);
        return;
      }
      this.router.navigate(['/checkout'], {
        queryParams: {
          productId: prod.id,
          quantity: this.quantity
        }
      });
    }
  }
}
