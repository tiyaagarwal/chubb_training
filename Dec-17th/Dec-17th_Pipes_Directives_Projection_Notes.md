# Dec 17, 2026 - Notes

## Authentication vs Authorization, JWT
See `Dec-17th_Authentication_Authorization_JWT.pdf` (5 pages with diagrams).

## Lifecycle hooks (Employee demo)
`salary = input(0)` is a signal input. Clicking Increase Salary changes it, which runs
`ngOnChanges` and `ngDoCheck`. Create Component runs the constructor, `ngOnInit` and the
after-content/after-view hooks. Destroy Component runs `ngOnDestroy`.

## Pipes
- Built-in: uppercase, lowercase, titlecase, currency:'INR', date:'dd-MMM-yyyy', percent,
  number:'1.2-2', slice:0:5, json. Pipes can be chained, for example `date:'dd-MMM-yyyy' | uppercase`.
- Custom pipe `mask` (`value`, `visibleDigits = 4`): `********9012`.
- Exercises: `grade` (marks to grade), `fileSize` (bytes to KB/MB/GB, 1024 based),
  `discount` (price with default 10 percent). Pipes do not change the original data.

## Custom directives
Attribute directives with `host` bindings and signals: `appHighlight` (background colour on hover,
yellow by default) and `appFontSize` (bigger text on hover).
An attribute written without a value (`<p appHighlight>`) gives an empty string, not the input's
default, so the directive uses `appHighlight() || 'yellow'`.

## Content projection
`<ng-content>` inside `app-card` shows whatever is written between `<app-card>` tags,
so the same card is reused for employee details and an insurance policy.

## Routing assignment (insurance portal)
Routes: `/home`, `/policies`, `/policy-details/:id`, `/about`, empty URL redirects to `/home`,
`**` shows Page Not Found. See `project2_routing-demo`.
