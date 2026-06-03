import { Product } from '../models/product';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    image: 'assets/images/headphones.jpg',
    rating: 4.8,
    reviewCount: 1247,
    salePrice: 299.99,
    originalPrice: 399.99,
    isNew: true,
    discount: 25,
    category: 'electronics'
  },
  {
    id: 2,
    name: 'Luxury Leather Handbag',
    image: 'assets/images/bag.jpg',
    rating: 4.9,
    reviewCount: 534,
    salePrice: 449.99,
    originalPrice: 599.99,
    discount: 25,
    category: 'fashion'
  },
  {
    id: 3,
    name: 'Organic Skincare Set',
    image: 'assets/images/skincare.jpg',
    rating: 4.8,
    reviewCount: 1456,
    salePrice: 89.99,
    isNew: true,
    category: 'beauty'
  },
  {
    id: 4,
    name: 'Premium Coffee Maker',
    image: 'assets/images/coffee.jpg',
    rating: 4.8,
    reviewCount: 1567,
    salePrice: 249.99,
    category: 'home'
  },
  {
    id: 5,
    name: 'Smart Fitness Watch',
    image: 'assets/images/watch.png',
    rating: 4.7,
    reviewCount: 892,
    salePrice: 199.99,
    originalPrice: 249.99,
    isNew: true,
    discount: 20,
    category: 'electronics'
  },
  {
    id: 6,
    name: 'Noise Cancelling Earbuds',
    image: 'assets/images/headphone.png',
    rating: 4.6,
    reviewCount: 312,
    salePrice: 149.99,
    originalPrice: 199.99,
    discount: 25,
    category: 'electronics'
  }
];
