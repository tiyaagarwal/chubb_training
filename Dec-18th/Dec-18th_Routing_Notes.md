# Dec 18, 2026 - Notes

Everything from today is about the Angular Router. `project2_routing-concepts` has the five small demos,
and `project1_learning-portal` puts them together in one exercise.

## 1. Query parameters
`<a routerLink="/employees" [queryParams]="{ department: 'IT' }">` gives `/employees?department=IT`.
The component reads it with `route.queryParamMap`. It is subscribed to, not read once, because the
same component is reused when only the query string changes. A missing value falls back to `'All'`.

## 2. Child (nested) routes
`/company` has its own `<router-outlet>` and children `list`, `add` and `reports`.
`{ path: '', redirectTo: 'list', pathMatch: 'full' }` opens the list by default.
`pathMatch: 'full'` means the redirect happens only when the whole remaining URL is empty.
The default is `'prefix'`, and every URL starts with an empty path, so without `'full'` it would redirect always.

## 3. Eager vs lazy loading
Eager: `component: Home` is bundled into the first download.
Lazy: `loadComponent: () => import('./payroll/payroll').then(m => m.Payroll)` becomes its own chunk,
downloaded only when the route is opened (the build output lists the lazy chunks, and in the browser
the chunk request appears only after clicking the link).

## 4. Route guard (authGuard)
`canActivate: [authGuard]`. The guard returns `true` to allow the route, or a `UrlTree` to redirect.
`router.createUrlTree(['/login'])` is preferred over `router.navigate()` inside a guard, because the guard
just says where to go and Angular does the redirect, instead of cancelling and starting a second navigation.
`route` has the route params and query params, `state.url` is the URL being requested.

## 5. Route resolver
`resolve: { reportData: reportsResolver }` fetches the data before the component is created.
The resolver here returns `of({...}).pipe(delay(3000))`, so the page waits 3 seconds and then opens
with the data already there (`route.snapshot.data['reportData']`). Navigation events are used to show a
Loading message during the wait.

## Learning Portal exercise
- Routes: `/` (Home), `/courses`, `/courses/:id`, `/login`, `/dashboard` (children `profile` and `progress`),
  and `**` back to Home. Courses and Dashboard are lazy loaded.
- Courses is one page. The category filter is a query parameter (`/courses?category=Cloud`) and the page
  shows "Selected category: Cloud" by reading `queryParamMap`. Every row has a View Details link to
  `/courses/101` (a route parameter, read with `paramMap`). An unknown id shows "Course not found".
- Dashboard is protected by `authGuard` and has nested Profile and Progress pages.
- The header shows the current route (`NavigationEnd` event, `urlAfterRedirects`) and Logged in or Not logged in.
- Login calls `https://dummyjson.com/auth/login` with HttpClient. The demo user is `emilys` and the password
  is `emilyspass` (it is `emilyspass`, not `emilypass`, checked against the API). The Profile page shows the
  name, username and email that the API sent back.
- If a logged out user opens `/dashboard`, the guard sends them to `/login?returnUrl=/dashboard/profile`,
  and after login they are taken back to that page.
