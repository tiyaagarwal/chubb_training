import { Routes } from '@angular/router';
import { adminGuard } from '../admin-guard';
import { ticketResolver, ticketsResolver } from '../ticket-resolvers';

// Child routes of /dashboard. This file is lazy loaded together with the Dashboard component.
export const DASHBOARD_ROUTES: Routes = [

  { path: '', redirectTo: 'tickets', pathMatch: 'full' },

  {
    path: 'tickets',
    title: 'Tickets',
    loadComponent: () => import('./tickets/tickets').then(m => m.Tickets),
    resolve: { tickets: ticketsResolver }
  },

  {
    path: 'tickets/:id',
    title: 'Ticket Details',
    loadComponent: () => import('./ticket-details/ticket-details').then(m => m.TicketDetails),
    resolve: { ticket: ticketResolver }
  },

  // only admins can open the summary
  {
    path: 'summary',
    title: 'Summary',
    canActivate: [adminGuard],
    loadComponent: () => import('./summary/summary').then(m => m.Summary)
  }

];
