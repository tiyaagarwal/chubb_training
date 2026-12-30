# Dec 29: Lazy and Eager Loading, ADO.NET, CORS and Angular with a Web API

## Lazy loading and eager loading (project1_webapi-student-course)

A `Student` belongs to one `Course`, and a `Course` has many students (`CourseId` on `Student`).

| | Lazy loading | Eager loading |
|---|---|---|
| Setup | `UseLazyLoadingProxies()` and `virtual` navigation properties | `Include(s => s.Course)` in the query |
| Queries sent | One for the student. A second one when `student.Course` is first read. | One query with a `LEFT JOIN` |
| Good when | The related data is needed only sometimes | The related data is always needed |
| Risk | Many extra queries when reading inside a loop (N+1) | Loads related rows that may not be used |

`LogTo(Console.WriteLine, LogLevel.Information)` prints the SQL, which shows the two queries and the single join. Endpoints: `GET api/students/eager/{id}` and `GET api/students/lazy/{id}`.

Other points in the project:
- `OnDelete(DeleteBehavior.SetNull)`: deleting a course sets `CourseId` to null on its students.
- Lazy loading proxies add a `lazyLoader` field and lose the `[JsonIgnore]` on `Course.Students`, so a JSON type modifier in `Program.cs` removes them from the output.

## Employee API and Angular app with CORS (project2_webapi-employee, project3_angular-employee)

- Angular app: Home, Employees and Contact us pages, routing, a `**` route for the 404 page. The Employees component calls the API through a service that uses `HttpClient`.
- API: `GET api/employees` and `GET api/employees/{id}`.
- A browser blocks a response when the page origin differs from the API origin. An origin is scheme, host and port, so `http://localhost:4200` and `http://localhost:5200` are different.
- CORS is the API's list of origins it allows (whitelisting): `AddCors` with `WithOrigins("http://localhost:4200")`, then `app.UseCors(...)` before `UseAuthorization` and `MapControllers`.
- For PUT, DELETE or custom headers the browser first sends an `OPTIONS` preflight request. The API answers it with 204 and the allow headers.

## ADO.NET (project4_console-adonet)

Package: `Microsoft.Data.SqlClient`. Database `TrainingDB` (script in `Dec-29th.sql`).

| File | Topic |
|------|-------|
| `ConnectionDemo.cs` | `SqlConnection`, `Open()`, `Close()`, connection state |
| `InsertProduct.cs` | `SqlCommand` with parameters and `ExecuteNonQuery()` |
| `ReadProducts.cs` | `ExecuteReader()` and `SqlDataReader.Read()` |
| `PlaceOrderTransaction.cs` | `BeginTransaction()`, `Commit()`, `Rollback()` |

- Parameters (`@Name`) keep user input out of the SQL text, which also prevents SQL injection.
- `ExecuteNonQuery()` for INSERT, UPDATE, DELETE. `ExecuteReader()` for rows. `ExecuteScalar()` for a single value.
- The transaction reduces stock and inserts the order together. If either step fails, both are rolled back.
- Windows login (`Trusted_Connection=True`) is used in class. A SQL login string works the same way and can be set with the `TRAININGDB_CONNECTION` environment variable.

## Product API and Angular exercise (project5_product-api, project6_product-catalog-app)

- API on SQL Server (`ProductCatalogDB`): GET all, GET by id, POST, PUT, DELETE, validation attributes on `Product`, seeded with `HasData`, CORS for `http://localhost:4200` only.
- Angular app: product list, product details, a reactive form for add and edit, delete with a confirmation, and error messages when the API is not reachable or an id is wrong.
