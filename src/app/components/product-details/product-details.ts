import { Component, inject } from '@angular/core';
import { Iproduct } from '../../interfaces/iproduct';
import { Products } from '../../services/products/products';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Spinner } from '../spinner/spinner';

@Component({
  selector: 'app-product-details',
  imports: [Spinner],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
currentId: number = 0;
  loading: boolean = false;
  product: Iproduct = {} as Iproduct;
  private readonly productsService = inject(Products);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly location = inject(Location);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((paramMap) => {
      this.currentId = Number(paramMap.get('id'));
      this.getProduct();
    })
  }
  getProduct() {
    this.loading = true;
    this.productsService.getProductById(this.currentId).subscribe({
      next: (res) => {
        this.product = res;
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      }
    })
  }
  backTo() {
    this.location.back();
  }
}
