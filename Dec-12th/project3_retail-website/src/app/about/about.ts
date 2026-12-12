import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  facts = [
    { value: '2019', label: 'Year we started' },
    { value: '9', label: 'Product categories' },
    { value: '3 days', label: 'Typical delivery time' },
    { value: '7 days', label: 'Easy returns' }
  ];

  values = [
    { title: 'Honest prices', text: 'The price you see is the price you pay. Delivery is free and taxes are included.' },
    { title: 'Products we would use', text: 'Every item is checked by our buying team before it is listed. If we would not buy it, we do not sell it.' },
    { title: 'Support that answers', text: 'Write to us and a person replies within one working day. No bots, no ticket numbers to chase.' }
  ];

  steps = [
    { year: '2019', text: 'Shopzy starts as a two person team selling phone accessories from a small office in Pune.' },
    { year: '2021', text: 'We add laptops, audio and watches and open a second warehouse in Hyderabad.' },
    { year: '2023', text: 'Home and kitchen, clothing and footwear join the catalogue.' },
    { year: '2026', text: 'Today we ship to most pin codes in India and keep adding categories every quarter.' }
  ];
}
