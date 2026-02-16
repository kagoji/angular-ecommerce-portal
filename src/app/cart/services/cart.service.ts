import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
    items: any[] = [];

  add(item: any) {
    this.items.push(item);
  }

  total() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
  totalItem() {
    return this.items.length;
  }
}