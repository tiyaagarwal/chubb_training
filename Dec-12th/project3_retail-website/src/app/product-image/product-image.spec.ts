import { TestBed } from '@angular/core/testing';
import { ProductImage } from './product-image';
import { ProductKind } from '../models/shop.models';

describe('ProductImage', () => {
  const kinds: ProductKind[] = [
    'phone', 'laptop', 'monitor', 'headphones', 'camera', 'watch',
    'shoe', 'tshirt', 'backpack', 'bottle', 'kettle', 'lamp'
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductImage] }).compileComponents();
  });

  it('should draw something for every kind of product', async () => {
    for (const kind of kinds) {
      const fixture = TestBed.createComponent(ProductImage);
      fixture.componentRef.setInput('kind', kind);
      await fixture.whenStable();
      const shapes = (fixture.nativeElement as HTMLElement).querySelectorAll('svg > *');
      expect(shapes.length).toBeGreaterThan(0);
    }
  });
});
