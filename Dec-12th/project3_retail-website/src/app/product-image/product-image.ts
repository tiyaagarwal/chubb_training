import { Component, input } from '@angular/core';
import { ProductKind } from '../models/shop.models';

// Draws a flat illustration of the product, tinted with the chosen colour.
// No image files and no network calls are needed.
@Component({
  selector: 'app-product-image',
  templateUrl: './product-image.html',
  styleUrl: './product-image.css'
})
export class ProductImage {
  kind = input.required<ProductKind>();
  color = input('#2a2d34');
  label = input('');
}
