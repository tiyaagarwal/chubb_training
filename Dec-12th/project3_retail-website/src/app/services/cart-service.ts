import { Service, computed, inject, signal } from '@angular/core';
import { CartItem, CartLine, Product } from '../models/shop.models';
import { ProductService } from './product-service';

const STORAGE_KEY = 'shopzy-cart';

@Service()
export class CartService {

  private products = inject(ProductService);

  private items = signal<CartItem[]>(this.load());

  readonly lines = computed<CartLine[]>(() =>
    this.items()
      .map(i => {
        const product = this.products.byId(i.productId);
        if (!product) return null;
        const color = product.colors[i.colorIndex] ?? product.colors[0];
        return { ...i, product, color, lineTotal: product.price * i.qty };
      })
      .filter((l): l is CartLine => l !== null)
  );

  // shown for a few seconds in the header after something is added
  readonly lastAdded = signal<Product | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  readonly count = computed(() => this.items().reduce((n, i) => n + i.qty, 0));
  readonly subtotal = computed(() => this.lines().reduce((sum, l) => sum + l.lineTotal, 0));
  readonly mrpTotal = computed(() => this.lines().reduce((sum, l) => sum + l.product.mrp * l.qty, 0));
  readonly savings = computed(() => this.mrpTotal() - this.subtotal());

  add(product: Product, colorIndex = 0, qty = 1) {
    this.items.update(list => {
      const existing = list.find(i => i.productId === product.id && i.colorIndex === colorIndex);
      if (existing) {
        return list.map(i =>
          i === existing ? { ...i, qty: Math.min(i.qty + qty, 10, product.stock) } : i
        );
      }
      return [...list, { productId: product.id, colorIndex, qty: Math.min(qty, product.stock) }];
    });
    this.save();

    this.lastAdded.set(product);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.lastAdded.set(null), 4000);
  }

  setQty(productId: number, colorIndex: number, qty: number) {
    this.items.update(list =>
      list.map(i => (i.productId === productId && i.colorIndex === colorIndex ? { ...i, qty } : i))
    );
    this.save();
  }

  remove(productId: number, colorIndex: number) {
    this.items.update(list => list.filter(i => !(i.productId === productId && i.colorIndex === colorIndex)));
    this.save();
  }

  clear() {
    this.items.set([]);
    this.save();
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items()));
  }

  private load(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}
