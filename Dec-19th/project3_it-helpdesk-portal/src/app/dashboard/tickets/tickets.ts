import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Ticket } from '../../ticket.model';

@Component({
  selector: 'app-tickets',
  imports: [RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {

  route = inject(ActivatedRoute);
  router = inject(Router);

  // the ticket list comes from the resolver (hardcoded data, 1 second delay on purpose)
  allTickets: Ticket[] = this.route.snapshot.data['tickets'];

  // the filters are kept in the URL as query parameters: ?priority=High&status=Open
  priority = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('priority') ?? 'All')),
    { initialValue: 'All' }
  );

  status = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('status') ?? 'All')),
    { initialValue: 'All' }
  );

  priorities = ['All', 'High', 'Medium', 'Low'];

  statuses = ['All', 'Open', 'Resolved'];

  tickets = computed(() =>
    this.allTickets.filter(t =>
      (this.priority() === 'All' || t.priority === this.priority()) &&
      (this.status() === 'All' || t.status === this.status())
    )
  );

  // changing a dropdown only changes the query parameter, the list filters itself
  setFilter(name: 'priority' | 'status', value: string) {

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [name]: value === 'All' ? null : value },
      queryParamsHandling: 'merge'
    });

  }

}
