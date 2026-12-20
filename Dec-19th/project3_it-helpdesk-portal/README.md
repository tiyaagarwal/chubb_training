# IT Helpdesk Portal

Angular 22 practice project (19 Dec 2026) that uses everything learnt so far in one app.

- Login with the dummyjson API (JWT). Admin: `emilys` / `emilyspass`, normal user: `averyp` / `averyppass`
- Token, role and username are saved in localStorage (stays logged in after a refresh)
- Guards: `authGuard` (login needed), `adminGuard` (admin role needed)
- HTTP interceptors in an array: `authInterceptor` adds the Bearer token to `/auth/me`, `errorInterceptor` logs out on a 401
- Lazy loading: Dashboard, its child routes (Tickets, Ticket Details, Summary) and Admin
- Child routes with a redirect (`/dashboard` goes to `/dashboard/tickets`)
- Route parameter (`/dashboard/tickets/:id`) and query parameters (`?priority=High&status=Open`)
- Resolvers with a 1 second delay on purpose (ticket list and ticket details)
- Role based access: the Admin link and the Summary link are hidden for normal users, and the routes are guarded too
- Only admins can resolve or reopen a ticket
- `**` wildcard route for the 404 page, page titles, `routerLinkActive`
- All ticket data is hardcoded in `src/app/ticket-store.ts` (no API call for tickets)

```bash
npm install
ng serve
```
