import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ProductDetails } from './product-details';
import { CartService } from '../services/cart-service';

describe('ProductDetails', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'products/:id', component: ProductDetails }])],
    }).compileComponents();
  });

  it('should show the product for the id in the address', async () => {
    const harness = await RouterTestingHarness.create('/products/5');
    expect(harness.routeNativeElement?.textContent).toContain('Zenith Book 14');
  });

  it('should say so when the id does not exist', async () => {
    const harness = await RouterTestingHarness.create('/products/999');
    expect(harness.routeNativeElement?.textContent).toContain('could not find that product');
  });

  it('should add the chosen colour to the cart', async () => {
    const harness = await RouterTestingHarness.create('/products/1');
    const el = harness.routeNativeElement as HTMLElement;
    (el.querySelectorAll('.sw')[1] as HTMLButtonElement).click();
    await harness.fixture.whenStable();
    (Array.from(el.querySelectorAll('button')).find(b => b.textContent?.includes('Add to Cart')) as HTMLButtonElement).click();

    const lines = TestBed.inject(CartService).lines();
    expect(lines.length).toBe(1);
    expect(lines[0].color.name).toBe('Ocean Blue');
  });
});
