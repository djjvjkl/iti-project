import { Routes } from '@angular/router';
import { AllProducts } from './components/all-products/all-products';
import { ProductDetails } from './components/product-details/product-details';
import { Cart } from './components/cart/cart';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
{path: '', redirectTo: 'products', pathMatch: 'full'},
  {path: 'products', component: AllProducts, title: 'products page'},
  {path: 'product/:id', component: ProductDetails, title: 'product page'},
  {path: 'cart', component: Cart, title: 'cart page'},
  {path: '**', component: NotFound, title: '404 page'},
];
