import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());

  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product): void {

    const currentItems = this.cartSubject.value;

    const existingItem = currentItems.find(
      item => item.product.id === product.id
    );

    let updatedItems: CartItem[];

    if (existingItem) {

      updatedItems = currentItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    } else {

      updatedItems = [
        ...currentItems,
        {
          product: product,
          quantity: 1
        }
      ];

    }

    this.cartSubject.next(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  }

  removeFromCart(productId: number): void {

    const currentItems = this.cartSubject.value;

    const updatedItems = currentItems.filter(
      item => item.product.id !== productId
    );

    this.cartSubject.next(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  }

  clearCart(): void {
    this.cartSubject.next([]);
    localStorage.removeItem('cart');
  }

  getCartItems(): CartItem[] {
    return this.cartSubject.value;
  }

  private loadCart(): CartItem[] {

    const cart = localStorage.getItem('cart');

    if (!cart) {
      return [];
    }

    return JSON.parse(cart);
  }

  increaseQuantity(productId: number): void {

    const currentItems = this.cartSubject.value;

    const updatedItems = currentItems.map(item =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    this.cartSubject.next(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  }

  decreaseQuantity(productId: number): void {

    const currentItems = this.cartSubject.value;

    const updatedItems = currentItems
      .map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0);

    this.cartSubject.next(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  }

  getTotalQuantity(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
}