import { Category } from './category.model';
import { Size } from './size.model';
import { Rating } from './rating.model';
import { Review } from './review.model';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPersent: number;
  quantity: number;
  brand: string;
  color: string;
  sizes: Size[];
  imageUrl: string;
  ratings: Rating[];
  reviews: Review[];
  numRatings: number;
  category: Category;
  createdAt: string;
}