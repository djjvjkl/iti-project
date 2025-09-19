import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Spinner } from '../spinner/spinner';
import { Select } from '../select/select';
import { Product } from '../product/product';
import { Iproduct } from '../../interfaces/iproduct';
import { Subscription } from 'rxjs';
import { Categories } from '../../services/categories/categories';
import { Products } from '../../services/products/products';

@Component({
  selector: 'app-all-products',
  imports: [Spinner, Select, Product],
  templateUrl: './all-products.html',
  styleUrl: './all-products.css'
})
export class AllProducts implements OnInit, OnDestroy {
products!: Iproduct[];
  categories!: string[];
  subscriptions: Subscription[] = [];
  cartProducts: any[] = [];
  loading: boolean = false;
  private readonly productsService = inject(Products);
  private readonly categoryService = inject(Categories);
  ngOnInit(): void {
    this.getProducts();
    this.getCategories();
  }
  getProducts() {
    this.loading = true;
    this.subscriptions.push(this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res;
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      }
    }))
  }
  getCategories() {
    this.loading = true;
    this.subscriptions.push(this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res;
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      }
    }))
  }
  filterCategories(e: any) {
    let value = e.target.value;
    (value == 'all') ? this.getProducts() : this.getProductsCategory(value);
  }
  getProductsCategory(category: string) {
    this.loading = true;
    this.subscriptions.push(this.categoryService.getCategory(category).subscribe({
      next: (res) => {
        this.products = res;
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      }
    }))
  }
  addToCart(event: any) {
    if ('cart' in localStorage) {
      this.cartProducts = JSON.parse(localStorage.getItem('cart')!);
      let productExists = this.cartProducts.find((item) => item.item.id == event.item.id);
      if (productExists) {
        alert('product already in cart');
      } else {
        alert('product added successfully to your cart')
        this.cartProducts.push(event);
        localStorage.setItem('cart', JSON.stringify(this.cartProducts));
      }
    } else {
      this.cartProducts.push(event);
      localStorage.setItem('cart', JSON.stringify(this.cartProducts));
    }
  }
  ngOnDestroy(): void {
    this.subscriptions.forEach((subscription) => {
      subscription.unsubscribe();
    })
  }
}
