# Dec 28: MVC Practice, EF Core CRUD and Web API with Relationships

## Passing data from a controller to a view

| Mechanism | Type | Lives for | Notes |
|-----------|------|-----------|-------|
| `ViewData` | Dictionary with string keys | Current request | Needs a cast for non-string values. |
| `ViewBag` | Dynamic wrapper over `ViewData` | Current request | Same storage as `ViewData`. A value set in one can be read from the other. |
| `TempData` | Dictionary stored in a cookie or session | Until it is read, so it survives a redirect | Removed after the first read. `Keep()` marks it to stay for one more request. `Peek()` reads without marking it as read. |

Demo: `project2_mvc-practice` (hotel reservation). `Book()` sets all three values and redirects. After the redirect only `TempData` is still there. Three confirmation actions compare a plain read, `Keep()` and `Peek()`, and a refresh shows the difference.

## MVC practice exercises (project2_mvc-practice)

1. Movie portal: `ViewData` for one movie, `ViewBag` for a list of recommendations, links between the two views.
2. Hotel reservation: `TempData`, `ViewData`, `ViewBag`, redirect, `Keep()` and `Peek()`.
3. Vehicle management: a `Vehicle` model, a strongly typed view with a table, a LINQ filter for price above 200000, and the total count.
4. Employee registration: GET and POST `Register()`, model binding, data annotations (`Required`, `StringLength`, `EmailAddress`, `Range`), `ModelState.IsValid`, `asp-validation-for`, client-side validation through the validation scripts partial.

No database is used in these four exercises (in-memory data only).

## Student MVC with EF Core (project3_mvc-efcore-student)

- `Student` model and an `AppDbContext` with `DbSet<Student>`.
- The connection string is in `appsettings.json` and `AddDbContext` registers the context. SQLite is used here so that no server is needed. `UseSqlServer` is the only line that changes for SQL Server.
- Migrations: `dotnet ef migrations add InitialCreate`, then `dotnet ef database update`. The tool is pinned in `dotnet-tools.json`.
- `StudentsController` has Index, Details, Create, Edit and Delete with the matching views.
- `project1_mvc-student` is a smaller first version: one `Student` shown in a view and a Create form with validation, with no database.

## Web API with EF Core (project4_webapi-efcore-employee)

- Controller with `[ApiController]` and `[Route("api/[controller]")]`.
- GET all, GET by id, POST, PUT, DELETE on SQLite. An `.http` file with sample requests is included.
- Status codes: 200 for reads, 201 with `CreatedAtAction` for POST, 204 for PUT and DELETE, 404 when the id does not exist, 400 for an invalid model or an id that does not match the body.

## Web API with a relationship (project5_webapi-product-order)

- One product has many orders. `Order` holds `ProductId` and a `Product` navigation property.
- A required foreign key (`ProductId` is an `int`) means EF Core uses cascade delete by default. The migration shows `ReferentialAction.Cascade`, so deleting a product deletes its orders.
- `[JsonIgnore]` on `Order.Product` stops the product to orders to product loop when the JSON is written.
- Creating an order reads the product price and sets `TotalAmount = price * quantity`. An unknown product returns 400.
