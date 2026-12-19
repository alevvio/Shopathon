import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  cartCount = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {

    this.cartService.cart$.subscribe({
      next: (items) => {
        this.cartCount = items.reduce(
          (total, item) => total + item.quantity,
          0
        );
      }
    });

  }
}