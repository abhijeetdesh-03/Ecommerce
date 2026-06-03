import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../shared/models/product';
import { PRODUCTS } from '../../shared/data/products';
import { CartService } from '../../shared/services/cart/cart.service';
import { FavoritesService } from '../../shared/services/favorites/favorites.service';
import { AuthService } from '../../shared/services/auth/auth.service';

@Component({
  selector: 'app-product-listing',
  standalone: false,
  templateUrl: './product-listing.html',
  styleUrl: './product-listing.scss'
})
export class ProductListing implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);
  private favoritesService = inject(FavoritesService);
  private authService = inject(AuthService);

  categoryName = signal<string>('');
  categoryTitle = signal<string>('');
  allProducts = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  
  // Filter states
  selectedSubcategories = signal<string[]>([]);
  priceLimit = signal<number>(1000);
  sortBy = signal<string>('Featured');
  searchQuery = signal<string>('');

  categorySubcategories = computed(() => {
    const cat = this.categoryName();
    if (cat === 'electronics') {
      return ['Audio', 'Wearables', 'Accessories', 'Smart Home'];
    } else if (cat === 'fashion') {
      return ['Bags', 'Clothing', 'Accessories'];
    } else if (cat === 'beauty') {
      return ['Skincare', 'Cosmetics', 'Haircare'];
    } else if (cat === 'home') {
      return ['Appliances', 'Decor', 'Kitchen'];
    }
    return [];
  });

  ngOnInit() {
    this.route.data.subscribe(data => {
      const cat = data['category'] || 'all';
      const title = data['title'] || 'Products';
      this.categoryName.set(cat);
      this.categoryTitle.set(title);
      this.resetFilters();
      this.loadProducts();
    });

    this.route.queryParams.subscribe(params => {
      if (this.categoryName() === 'search') {
        const query = params['q'] || '';
        this.searchQuery.set(query);
        this.categoryTitle.set(`Search Results for "${query}"`);
        this.loadProducts();
      }
    });
  }

  loadProducts() {
    const cat = this.categoryName();
    let prods = [...PRODUCTS];

    if (cat === 'search') {
      const query = this.searchQuery().toLowerCase();
      prods = prods.filter(p => p.name.toLowerCase().includes(query));
    } else if (cat !== 'all') {
      prods = prods.filter(p => p.category === cat);
    }

    this.allProducts.set(prods);
    this.applyFilters();
  }

  toggleSubcategory(sub: string) {
    const current = this.selectedSubcategories();
    if (current.includes(sub)) {
      this.selectedSubcategories.set(current.filter(s => s !== sub));
    } else {
      this.selectedSubcategories.set([...current, sub]);
    }
    this.applyFilters();
  }

  onPriceChange(event: Event) {
    const val = Number((event.target as HTMLInputElement).value);
    this.priceLimit.set(val);
    this.applyFilters();
  }

  onSortChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.sortBy.set(val);
    this.applyFilters();
  }

  resetFilters() {
    this.selectedSubcategories.set([]);
    this.priceLimit.set(1000);
    this.sortBy.set('Featured');
    this.applyFilters();
  }

  applyFilters() {
    let prods = [...this.allProducts()];

    // 1. Filter by price
    prods = prods.filter(p => p.salePrice <= this.priceLimit());

    // 2. Filter by subcategories
    const subs = this.selectedSubcategories();
    if (subs.length > 0) {
      prods = prods.filter(p => {
        const name = p.name.toLowerCase();
        return subs.some(sub => {
          if (sub === 'Audio') return name.includes('phone') || name.includes('earbud') || name.includes('sound');
          if (sub === 'Wearables') return name.includes('watch') || name.includes('band');
          if (sub === 'Accessories' || sub === 'Bags') return name.includes('bag') || name.includes('case');
          if (sub === 'Smart Home' || sub === 'Appliances' || sub === 'Kitchen') return name.includes('coffee') || name.includes('smart') || name.includes('maker');
          if (sub === 'Skincare') return name.includes('skin') || name.includes('cream');
          return false;
        });
      });
    }

    // 3. Sort products
    const sort = this.sortBy();
    if (sort === 'Price Low to High') {
      prods.sort((a, b) => a.salePrice - b.salePrice);
    } else if (sort === 'Price High to Low') {
      prods.sort((a, b) => b.salePrice - a.salePrice);
    } else if (sort === 'Newest') {
      prods.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    this.filteredProducts.set(prods);
  }
}
