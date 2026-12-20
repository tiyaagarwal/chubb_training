import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { delay, of } from 'rxjs';
import { Ticket } from './ticket.model';
import { TicketStore } from './ticket-store';

// The delay is on purpose, so the "Loading..." message of the resolver can be seen.
export const ticketsResolver: ResolveFn<Ticket[]> = () => {

  const store = inject(TicketStore);

  return of(store.tickets()).pipe(delay(1000));

};

export const ticketResolver: ResolveFn<Ticket | undefined> = (route) => {

  const store = inject(TicketStore);

  const id = Number(route.paramMap.get('id'));

  return of(store.getById(id)).pipe(delay(1000));

};
