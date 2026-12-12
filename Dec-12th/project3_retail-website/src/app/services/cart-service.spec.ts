import { TestBed } from '@angular/core/testing';
import { CartService } from './cart-service';
import { ProductService } from './product-service';

describe('CartService', () => {
  let cart: CartService;
  let products: ProductService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    cart = TestBed.inject(CartService);
    products = TestBed.inject(ProductService);
  });

  it('should start empty', () => {
    expect(cart.count()).toBe(0);
    expect(cart.subtotal()).toBe(0);
  });

  it('should add items and work out the total', () => {
    cart.add(products.byId(1)!, 0, 2); // 18999 x 2
    cart.add(products.byId(3)!);       // 8999
    expect(cart.count()).toBe(3);
    expect(cart.subtotal()).toBe(18999 * 2 + 8999);
  });

  it('should merge the same product and colour into one line', () => {
    cart.add(products.byId(1)!, 0);
    cart.add(products.byId(1)!, 0);
    cart.add(products.byId(1)!, 1);
    expect(cart.lines().length).toBe(2);
    expect(cart.count()).toBe(3);
  });

  it('should change quantity, remove and clear', () => {
    cart.add(products.byId(1)!);
    cart.setQty(1, 0, 4);
    expect(cart.count()).toBe(4);
    cart.remove(1, 0);
    expect(cart.count()).toBe(0);
    cart.add(products.byId(2)!);
    cart.clear();
    expect(cart.lines()).toEqual([]);
  });

  it('should work out how much the customer saves', () => {
    cart.add(products.byId(1)!); // mrp 24999, price 18999
    expect(cart.savings()).toBe(6000);
  });
});
