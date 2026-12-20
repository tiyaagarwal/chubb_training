import { Injectable, computed, signal } from '@angular/core';
import { Ticket } from './ticket.model';

// All ticket data is hardcoded here. There is no API call for tickets.
const TICKETS: Ticket[] = [
  { id: 201, issue: 'Laptop battery drains in one hour', department: 'Sales', priority: 'High', status: 'Open', raisedBy: 'Rohan Mehta', raisedOn: '14 Dec 2026' },
  { id: 202, issue: 'Cannot connect to office Wi-Fi', department: 'Operations', priority: 'High', status: 'Open', raisedBy: 'Sneha Kulkarni', raisedOn: '14 Dec 2026' },
  { id: 203, issue: 'Request for a second monitor', department: 'Design', priority: 'Low', status: 'Resolved', raisedBy: 'Arjun Nair', raisedOn: '15 Dec 2026' },
  { id: 204, issue: 'Outlook keeps asking for the password', department: 'HR', priority: 'Medium', status: 'Open', raisedBy: 'Priya Sharma', raisedOn: '15 Dec 2026' },
  { id: 205, issue: 'Install Visual Studio 2026', department: 'Engineering', priority: 'Low', status: 'Resolved', raisedBy: 'Karan Singh', raisedOn: '16 Dec 2026' },
  { id: 206, issue: 'Shared drive access denied', department: 'Finance', priority: 'High', status: 'Resolved', raisedBy: 'Meera Iyer', raisedOn: '16 Dec 2026' },
  { id: 207, issue: 'Printer on floor 3 shows paper jam', department: 'Operations', priority: 'Medium', status: 'Open', raisedBy: 'Vikram Rao', raisedOn: '17 Dec 2026' },
  { id: 208, issue: 'VPN disconnects every 10 minutes', department: 'Engineering', priority: 'High', status: 'Open', raisedBy: 'Ananya Das', raisedOn: '17 Dec 2026' },
  { id: 209, issue: 'Reset my Teams password', department: 'Sales', priority: 'Low', status: 'Resolved', raisedBy: 'Imran Khan', raisedOn: '18 Dec 2026' },
  { id: 210, issue: 'Webcam not detected in meetings', department: 'HR', priority: 'Medium', status: 'Resolved', raisedBy: 'Divya Patel', raisedOn: '18 Dec 2026' },
  { id: 211, issue: 'Excel crashes when opening the payroll file', department: 'Finance', priority: 'Medium', status: 'Open', raisedBy: 'Suresh Pillai', raisedOn: '19 Dec 2026' },
  { id: 212, issue: 'New joiner needs an email account', department: 'Design', priority: 'Low', status: 'Open', raisedBy: 'Tanvi Joshi', raisedOn: '19 Dec 2026' },
];

@Injectable({
  providedIn: 'root'
})
export class TicketStore {

  tickets = signal<Ticket[]>(TICKETS);

  total = computed(() => this.tickets().length);

  open = computed(() => this.tickets().filter(t => t.status === 'Open').length);

  resolved = computed(() => this.tickets().filter(t => t.status === 'Resolved').length);

  getById(id: number) {
    return this.tickets().find(t => t.id === id);
  }

  setStatus(id: number, status: 'Open' | 'Resolved') {
    this.tickets.update(list =>
      list.map(t => t.id === id ? { ...t, status } : t)
    );
  }

  // number of tickets for each department, used by the Summary page
  byDepartment = computed(() => {

    const counts: Record<string, number> = {};

    for (const ticket of this.tickets()) {
      counts[ticket.department] = (counts[ticket.department] ?? 0) + 1;
    }

    return Object.entries(counts).map(([department, count]) => ({ department, count }));

  });

  byPriority = computed(() =>
    (['High', 'Medium', 'Low'] as const).map(priority => ({
      priority,
      count: this.tickets().filter(t => t.priority === priority).length
    }))
  );

}
