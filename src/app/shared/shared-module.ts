import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Loader } from './components/loader/loader';
import { ProductCard } from './components/product-card/product-card';

@NgModule({
  declarations: [Navbar, Footer, Loader, ProductCard],
  imports: [CommonModule, RouterModule],
  exports: [Navbar, Footer, Loader, ProductCard, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SharedModule { }
