import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart';
import { CartItem } from '../../core/models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe({
      next: (items) => {
        console.log('CART UPDATED:', items);

        this.cartItems = items;
      }
    });
  }

  increaseQuantity(productId: number): void {
    this.cartService.increaseQuantity(productId);
  }

  decreaseQuantity(productId: number): void {
    this.cartService.decreaseQuantity(productId);
  }

  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + (item.product.discountedPrice * item.quantity),
      0
    );
  }

  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
}