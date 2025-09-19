import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Iproduct } from '../../interfaces/iproduct';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  @Input({required: true}) product!: Iproduct;
  clicked: boolean = false;
  amount: number = 0;
  @Output() item: EventEmitter<any> = new EventEmitter();
  private readonly router = inject(Router);
  goToDetails(id: number) {
    this.router.navigateByUrl(`/product/${id}`);
  }
  add() {
    this.item.emit({item: this.product, quantity: this.amount});
  }
}
