import { TestBed } from '@angular/core/testing';
import { ProductService } from './product-service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should find a product by id', () => {
    expect(service.byId(1)?.brand).toBe('Nova');
    expect(service.byId(9999)).toBeUndefined();
  });

  it('should match plural words, so "shoes" finds the footwear', () => {
    const names = service.search('shoes', 'all', 'featured').map(p => p.category);
    expect(names.length).toBeGreaterThan(0);
    expect(names.every(c => c === 'footwear')).toBe(true);
  });

  it('should treat "phone" and "mobile" as the same thing', () => {
    const phone = service.search('phone', 'all', 'featured').map(p => p.id).sort();
    const mobile = service.search('mobile', 'all', 'featured').map(p => p.id).sort();
    expect(phone.length).toBeGreaterThan(0);
    expect(phone).toEqual(mobile);
  });

  it('should not mix up "phone" with "headphones"', () => {
    const phones = service.search('phone', 'all', 'featured');
    expect(phones.every(p => p.category === 'mobiles')).toBe(true);
    const headphones = service.search('headphones', 'all', 'featured');
    expect(headphones.every(p => p.category === 'audio')).toBe(true);
  });

  it('should need every word to match', () => {
    const results = service.search('nova phone', 'all', 'featured');
    expect(results.length).toBe(1);
    expect(results[0].brand).toBe('Nova');
  });

  it('should stay inside the selected category', () => {
    const all = service.search('', 'watches', 'featured');
    expect(all.length).toBe(4);
    expect(service.search('phone', 'watches', 'featured')).toEqual([]);
  });

  it('should sort by price', () => {
    const asc = service.search('', 'all', 'price-asc').map(p => p.price);
    const desc = service.search('', 'all', 'price-desc').map(p => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });

  it('should return nothing for words that match no product', () => {
    expect(service.search('zzzz', 'all', 'featured')).toEqual([]);
  });

  it('should suggest product names while typing', () => {
    const list = service.suggest('lap', 'all');
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].toLowerCase()).toContain('lap');
    expect(service.suggest('', 'all')).toEqual([]);
  });

  it('should work out the discount percentage', () => {
    const p = service.byId(1)!; // 18999 on 24999
    expect(service.discount(p)).toBe(24);
  });
});
