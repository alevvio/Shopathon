import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product: Product | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('Product ID not found in URL');
      return;
    }

    const productId = Number(id);

    this.productService.getProductById(productId).subscribe({

      next: (product) => {

        console.log('PRODUCT:', product);

        this.product = product;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('API ERROR:', error);
      }

    });
  }

  addToCart(): void {

    if (!this.product) {
      return;
    }

    this.cartService.addToCart(this.product);

    console.log('Added to cart:', this.product);
  }
}