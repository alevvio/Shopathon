import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.productService.getProducts(
      '',
      [],
      [],
      0,
      100000,
      0,
      '',
      '',
      0,
      10
    ).subscribe({

      next: (response) => {

        console.log('RESPONSE:', response);

        this.products = response.content;

        console.log('COUNT:', this.products.length);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('API ERROR:', error);
      }

    });
  }
}