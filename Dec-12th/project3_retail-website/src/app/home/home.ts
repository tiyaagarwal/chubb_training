import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product, ProductKind } from '../models/shop.models';
import { CartService } from '../services/cart-service';
import { ProductService } from '../services/product-service';
import { ProductCard } from '../product-card/product-card';
import { ProductImage } from '../product-image/product-image';

interface Slide {
  heading: string;
  text: string;
  category: string;
  kind: ProductKind;
  color: string;
  bg: string;
  ink: string;
}

interface CategoryCard {
  title: string;
  category: string;
  items: Product[];
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, ProductImage],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  products = inject(ProductService);
  cart = inject(CartService);

  slides: Slide[] = [
    { heading: 'Upgrade to a new smartphone', text: 'Up to 30% off on 5G phones from Nova, Zenith and Pulse',
      category: 'mobiles', kind: 'phone', color: '#3a6ea5', bg: '#cddbe8', ink: '#13293d' },
    { heading: 'Work and study from anywhere', text: 'Laptops and monitors starting at ₹8,499',
      category: 'computers', kind: 'laptop', color: '#5a5f69', bg: '#e4dccd', ink: '#2e2a22' },
    { heading: 'Sound that follows you', text: 'Wireless and noise cancelling headphones, now under ₹9,000',
      category: 'audio', kind: 'headphones', color: '#c0392b', bg: '#d3e0d6', ink: '#1d3326' }
  ];

  current = signal(0);

  topCards: CategoryCard[] = [
    { title: 'Phones for every budget', category: 'mobiles', items: this.products.inCategory('mobiles', 4) },
    { title: 'Laptops and monitors', category: 'computers', items: this.products.inCategory('computers', 4) },
    { title: 'Watches for every wrist', category: 'watches', items: this.products.inCategory('watches', 4) },
    { title: 'Freshen up your home', category: 'home', items: this.products.inCategory('home', 4) }
  ];

  moreCards: CategoryCard[] = [
    { title: 'Shoes for walks and runs', category: 'footwear', items: this.products.inCategory('footwear', 4) },
    { title: 'Everyday clothing', category: 'clothing', items: this.products.inCategory('clothing', 4) },
    { title: 'Headphones and audio', category: 'audio', items: this.products.inCategory('audio', 4) },
    { title: 'Cameras and bags', category: 'cameras', items: [
      ...this.products.inCategory('cameras', 2), ...this.products.inCategory('bags', 2)
    ] }
  ];

  deals = this.products.topDeals(5);
  bestSellers = this.products.bestSellers(5);

  constructor() {
    const timer = setInterval(() => this.next(), 5000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  next() {
    this.current.update(i => (i + 1) % this.slides.length);
  }

  go(index: number) {
    this.current.set(index);
  }

  addToCart(product: Product) {
    this.cart.add(product);
  }
}
