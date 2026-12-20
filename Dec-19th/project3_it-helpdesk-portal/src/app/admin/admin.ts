import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketStore } from '../ticket-store';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {

  store = inject(TicketStore);

}
