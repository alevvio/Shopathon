import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Product } from '../models/product.model';
import { Page } from '../models/page.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly apiUrl = 'http://localhost:5454/api/products';

  constructor(private http: HttpClient) {}

  getProducts(
    category: string,
    colors: string[],
    sizes: string[],
    minPrice: number,
    maxPrice: number,
    minDiscount: number,
    sort: string,
    stock: string,
    pageNumber: number,
    pageSize: number
  ) {

    let params = new HttpParams()
      .set('category', category)
      .set('minPrice', minPrice)
      .set('maxPrice', maxPrice)
      .set('minDiscount', minDiscount)
      .set('sort', sort)
      .set('stock', stock)
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    if (colors.length > 0) {
      colors.forEach(color => {
        params = params.append('color', color);
      });
    } else {
      params = params.set('color', '');
    }

    if (sizes.length > 0) {
      sizes.forEach(size => {
        params = params.append('size', size);
      });
    } else {
      params = params.set('size', '');
    }

    return this.http.get<Page<Product>>(this.apiUrl, { params });
  }

  getProductById(productId: number) {
    return this.http.get<Product>(
      `${this.apiUrl}/id/${productId}`
    );
  }

  searchProducts(query: string) {
    const params = new HttpParams()
      .set('q', query);

    return this.http.get<Product[]>(
      `${this.apiUrl}/search`,
      { params }
    );
  }
}