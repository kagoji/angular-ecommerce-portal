import { Component } from '@angular/core';
import { CartService } from '../cart/services/cart.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {

  constructor(private cart: CartService) {}
  products = [
    { id: 1, name: "Shirt", price: 450 },
    { id: 2, name: "Shoes", price: 1200 },
    { id: 3, name: "Watch", price: 900 }
  ];

  addToCart(p: any) {
    this.cart.add(p);
    alert(p.name + " added to cart!");
  }
  
}
