# Dec 16: Angular Lifecycle Hooks, HttpClient and Interceptors

## Component lifecycle hooks (in the order they run)

| Order | Hook | When it runs |
|-------|------|--------------|
| 1 | `constructor` | Class is created. Used for setup and `inject()`, not for reading inputs. |
| 2 | `ngOnChanges` | An `@Input()` value changes (also once before `ngOnInit`). Gets a `SimpleChanges` object. |
| 3 | `ngOnInit` | Once, after the first inputs are set. Good place to load data. |
| 4 | `ngDoCheck` | Every change detection run. Keep the work light. |
| 4a | `ngAfterContentInit` / `ngAfterContentChecked` | After projected content (`ng-content`) is set up / checked. |
| 4b | `ngAfterViewInit` / `ngAfterViewChecked` | After the component's own view and child views are set up / checked. |
| 5 | `ngOnDestroy` | Just before the component is removed. Unsubscribe and clear timers here. |

Demo: `project1_http-demo/src/app/lifecycle`. The page has a Toggle button (create and destroy the child) and a Change input button (fires `ngOnChanges` again). `ngOnInit` runs once only.

## HttpClient

- `provideHttpClient()` in `app.config.ts`, then `inject(HttpClient)` in a service.
- `get`, `post`, `put`, `delete` return Observables, so nothing is sent until someone subscribes.
- Handle `next`, `error` and `complete` in `subscribe`.
- jsonplaceholder is a fake API: writes return success but are not saved, and a created post gets id 101.

## RxJS operators for search

- `Subject` to push typed values into a stream.
- `debounceTime(500)` waits until typing pauses before calling the API.
- `switchMap` cancels the previous request when a new value arrives (right for search).
- `mergeMap` keeps every request running (all four requests finish, nothing is cancelled).
- `catchError(() => of(null))` keeps the stream alive after a failed request.

## Interceptors (`HttpInterceptorFn`)

Created with `ng g interceptor <name>` and registered with `provideHttpClient(withInterceptors([...]))`. They run in the listed order on the way out and in reverse on the way back.

| Interceptor | What it does |
|-------------|--------------|
| `loggingInterceptor` | Logs the method and URL of each request and the response events. |
| `headerInterceptor` | Clones the request (requests are immutable) and adds an `X-Application-Name` header. |
| `performanceInterceptor` | Stores `Date.now()` before the call, uses `tap()` on the response and logs `GET /users/1 completed in 177 ms`. |
| `errorInterceptor` | `catchError` logs the status and message, then `throwError` passes the error on. |
