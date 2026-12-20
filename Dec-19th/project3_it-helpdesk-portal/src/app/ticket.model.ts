export type Priority = 'High' | 'Medium' | 'Low';

export type Status = 'Open' | 'Resolved';

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: Priority;
  status: Status;
  raisedBy: string;
  raisedOn: string;
}
