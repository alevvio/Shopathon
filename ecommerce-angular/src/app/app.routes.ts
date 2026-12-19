import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Cart } from './features/cart/cart';
import { Checkout } from './features/checkout/checkout';
import { ProductListComponent } from './features/products/product-list/product-list';
import { ProductDetails } from './features/products/product-details/product-details';
import { Login } from './features/auth/login/login';

export const routes: Routes = [
    {
        path:'',
        component: Home
    },
    {
        path: 'cart',
        component: Cart
    },
    {
        path: 'checkout',
        component: Checkout
    },
    {
        path: 'products',
        component: ProductListComponent
    },
    {
        path: 'products/:id',
        component: ProductDetails
    },
    {
        path: 'login',
        component: Login
    }
];
