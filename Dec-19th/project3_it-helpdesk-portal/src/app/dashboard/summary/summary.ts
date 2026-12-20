import { Component, inject } from '@angular/core';
import { TicketStore } from '../../ticket-store';

@Component({
  selector: 'app-summary',
  imports: [],
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary {

  store = inject(TicketStore);

}
