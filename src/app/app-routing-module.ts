import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './features/home/home';
import { ProductListing } from './features/product-listing/product-listing';
import { Auth } from './features/auth/auth';
import { Cart } from './features/cart/cart';
import { Favorites } from './features/favorites/favorites';
import { authGuard } from './shared/guards/auth.guard';
import { ProductDetails } from './features/product-details/product-details';
import { Checkout } from './features/checkout/checkout';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'electronics', component: ProductListing, data: { category: 'electronics', title: 'Electronics' } },
  { path: 'fashion', component: ProductListing, data: { category: 'fashion', title: 'Fashion' } },
  { path: 'beauty', component: ProductListing, data: { category: 'beauty', title: 'Beauty' } },
  { path: 'home-category', component: ProductListing, data: { category: 'home', title: 'Home & Decor' } },
  { path: 'search', component: ProductListing, data: { category: 'search', title: 'Search Results' } },
  { path: 'auth', component: Auth },
  { path: 'cart', component: Cart, canActivate: [authGuard] },
  { path: 'favorites', component: Favorites, canActivate: [authGuard] },
  { path: 'product/:id', component: ProductDetails },
  { path: 'checkout', component: Checkout, canActivate: [authGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
