# Day 3: SOLID Design Principles

*Chubb .NET Training • 09 December 2026*

## 1. What are the SOLID principles?

**SOLID** is a set of five object-oriented design principles that help you write code that is easy to read, change, test and reuse. The name is made from the first letter of each principle. They were introduced by Robert C. Martin ("Uncle Bob"); the SOLID acronym was coined by Michael Feathers.

![The five SOLID principles](images/solid_overview.png)

| Letter | Principle | The rule | Warning sign in code |
|---|---|---|---|
| **S** | Single Responsibility | A class should have one, and only one, reason to change | One class does many unrelated jobs |
| **O** | Open/Closed | Software entities should be open for extension, but closed for modification | A growing `if/else` or `switch` on type |
| **L** | Liskov Substitution | Objects of a superclass should be replaceable with objects of its subclasses | A subclass throws `NotSupportedException` |
| **I** | Interface Segregation | Clients should not be forced to depend on interfaces they do not use | Interface methods left empty or throwing |
| **D** | Dependency Inversion | Depend on abstractions, not on concretions | `new` used for dependencies inside a class |

**Why use them?** Code is easier to change without breaking other parts, easier to unit test, and easier to reuse. They are guidelines, not laws: apply them when they make the code simpler.

## 2. S: Single Responsibility Principle

**A class should have one, and only one, reason to change.** A *responsibility* is a reason to change. If the email rules and the database both change, `ClaimService` has to be edited for two different reasons.

![ClaimService split into ClaimValidator, ClaimRepository and EmailNotifier](images/solid_srp.png)

```csharp
// Before
public class ClaimService
{
    public bool Validate(Claim c) => c.Amount > 0;
    public void Save(Claim c)      { /* SQL code */ }
    public void SendEmail(Claim c) { /* SMTP code */ }
}

// After
public class ClaimValidator  { public bool Validate(Claim c) => c.Amount > 0; }
public class ClaimRepository { public void Save(Claim c) { /* SQL code */ } }
public class EmailNotifier   { public void Notify(Claim c) { /* SMTP code */ } }
```

## 3. O: Open/Closed Principle

**Software entities should be open for extension, but closed for modification.** You add new behaviour by writing new code, not by editing code that already works and is tested. Abstract classes, interfaces and polymorphism make this possible.

![A growing if/else chain replaced by Policy subclasses](images/solid_ocp.png)

```csharp
// Before
public decimal Premium(string type, decimal sum) =>
    type == "Health" ? sum * 0.02m :
    type == "Motor"  ? sum * 0.03m :
    throw new ArgumentException("Unknown type");

// After
public abstract class Policy { public abstract decimal Premium(decimal sum); }
public class HealthPolicy : Policy { public override decimal Premium(decimal sum) => sum * 0.02m; }
public class MotorPolicy  : Policy { public override decimal Premium(decimal sum) => sum * 0.03m; }
```

Adding travel insurance means writing `TravelPolicy : Policy`; no existing code is edited. (The rates are only for illustration.)

## 4. L: Liskov Substitution Principle

**Objects of a superclass should be replaceable with objects of its subclasses without breaking the program.** A subclass must keep every promise its base class makes. If it throws an exception or does nothing for a method the base class promises, it breaks the principle. It is named after Barbara Liskov.

![Penguin breaking Bird.Fly, fixed by moving Fly into an IFlyable interface](images/solid_lsp.png)

```csharp
// Before
public class Bird { public virtual void Fly() { /* flap */ } }
public class Penguin : Bird { public override void Fly() => throw new NotSupportedException(); }

// After
public class Bird { public void Eat() { } }
public interface IFlyable { void Fly(); }
public class Sparrow : Bird, IFlyable { public void Fly() { } }
public class Penguin : Bird { }   // makes no promise to fly
```

## 5. I: Interface Segregation Principle

**Clients should not be forced to depend on interfaces they do not use.** Prefer several small, focused interfaces over one large one.

![IMachine split into IPrinter, IScanner and IFax](images/solid_isp.png)

```csharp
// Before
public interface IMachine { void Print(); void Scan(); void Fax(); }

// After
public interface IPrinter { void Print(); }
public interface IScanner { void Scan(); }
public interface IFax     { void Fax(); }

public class BasicPrinter : IPrinter { public void Print() { } }
public class OfficeMachine : IPrinter, IScanner, IFax
{
    public void Print() { }  public void Scan() { }  public void Fax() { }
}
```

## 6. D: Dependency Inversion Principle

**Depend on abstractions, not on concretions.** High-level code (such as `OrderService`) should not depend on low-level code (such as SQL Server access). Both should depend on an interface.

![OrderService depending on IOrderRepository instead of SqlOrderRepository](images/solid_dip.png)

```csharp
// Before
public class OrderService
{
    private readonly SqlOrderRepository _repo = new SqlOrderRepository();
}

// After
public interface IOrderRepository { void Save(Order o); }
public class SqlOrderRepository : IOrderRepository { public void Save(Order o) { /* SQL */ } }

public class OrderService
{
    private readonly IOrderRepository _repo;
    public OrderService(IOrderRepository repo) => _repo = repo;
}

// ASP.NET Core wires it up in Program.cs
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
```

**Dependency Inversion** is the principle. **Dependency Injection (DI)** is the technique that supplies the dependency from outside, usually through the constructor. ASP.NET Core has a built-in DI container.

## Quick revision

| Principle | In one line | How to apply it |
|---|---|---|
| **S**ingle Responsibility | One class, one reason to change | Split the class by job |
| **O**pen/Closed | Extend with new code, do not edit old code | Abstract class or interface plus new subclasses |
| **L**iskov Substitution | A subclass can stand in for its parent | Redesign the hierarchy so promises hold |
| **I**nterface Segregation | Small interfaces, no unused methods | Split fat interfaces |
| **D**ependency Inversion | Depend on interfaces, not classes | Interface plus constructor injection |
