
import { ProductsComponent } from './products/products';
import { CartComponent } from './cart/cart';
import { Routes } from '@angular/router';


export const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'cart', component: CartComponent }
];

