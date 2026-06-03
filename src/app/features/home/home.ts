import { Component } from '@angular/core';
import { Product } from '../../shared/models/product';
import { PRODUCTS } from '../../shared/data/products';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  products: Product[] = PRODUCTS;
  categories = [
    {
      name: 'Electronics',
      description: 'Latest gadgets & tech',
      image: 'assets/images/electronics.jpg'
    },
    {
      name: 'Fashion',
      description: 'Style & accessories',
      image: 'assets/images/fashion.jpg'
    },
    {
      name: 'Beauty',
      description: 'Skincare & cosmetics',
      image: 'assets/images/beauty.jpg'
    },
    {
      name: 'Home',
      description: 'Furniture & decor',
      image: 'assets/images/home.jpg'
    }
  ];
}
