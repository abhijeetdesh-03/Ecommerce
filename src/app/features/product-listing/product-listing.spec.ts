import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ProductListing } from './product-listing';
import { SharedModule } from '../../shared/shared-module';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

describe('ProductListing', () => {
  let component: ProductListing;
  let fixture: ComponentFixture<ProductListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductListing],
      imports: [RouterTestingModule, SharedModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
