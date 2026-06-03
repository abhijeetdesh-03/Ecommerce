import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SharedModule } from './shared/shared-module';
import { Home } from './features/home/home';
import { ProductListing } from './features/product-listing/product-listing';
import { Auth } from './features/auth/auth';
import { Cart } from './features/cart/cart';
import { Favorites } from './features/favorites/favorites';
import { authInterceptor } from './shared/interceptors/auth.interceptor';
import { ProductDetails } from './features/product-details/product-details';
import { Checkout } from './features/checkout/checkout';

@NgModule({
  declarations: [App, Home, ProductListing, Auth, Cart, Favorites, ProductDetails, Checkout],
  imports: [BrowserModule, AppRoutingModule, SharedModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [App],
})
export class AppModule {}
