import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auth } from '../../auth';
import { TicketStore } from '../../ticket-store';

@Component({
  selector: 'app-ticket-details',
  imports: [RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css',
})
export class TicketDetails {

  route = inject(ActivatedRoute);
  store = inject(TicketStore);
  auth = inject(Auth);

  // the resolver already checked that the ticket exists and waited one second
  id = Number(this.route.snapshot.paramMap.get('id'));

  // read from the store, so the page updates when an admin resolves or reopens the ticket
  ticket = computed(() => this.store.tickets().find(t => t.id === this.id));

  isAdmin = computed(() => this.auth.role() === 'admin');

  resolve() {
    this.store.setStatus(this.id, 'Resolved');
  }

  reopen() {
    this.store.setStatus(this.id, 'Open');
  }

}
