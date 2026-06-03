import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCard],
      imports: [CommonModule, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;
    
    // Set mock product input
    component.product = {
      id: 1,
      name: 'Test Product',
      image: 'assets/images/headphones.jpg',
      rating: 4.5,
      reviewCount: 10,
      salePrice: 99.99,
      category: 'electronics'
    };
    
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
