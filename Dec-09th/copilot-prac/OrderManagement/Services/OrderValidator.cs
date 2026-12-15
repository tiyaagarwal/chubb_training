using OrderManagement.Models;

namespace OrderManagement.Services;

class OrderValidator
{
    private readonly IReadOnlyList<Func<Order, string?>> additionalRules;

    public OrderValidator(IEnumerable<Func<Order, string?>>? additionalRules = null)
    {
        this.additionalRules = additionalRules?.ToArray() ?? Array.Empty<Func<Order, string?>>();
    }

    public static string? ValidateName(string? name) =>
        string.IsNullOrWhiteSpace(name) ? "A value is required." : null;

    public static string? ValidateQuantity(int quantity) =>
        quantity < 1 ? "Please enter a positive whole number." : null;

    public static string? ValidateUnitPrice(decimal unitPrice) =>
        unitPrice < 0 ? "Please enter a valid non-negative price." : null;

    public string? Validate(Order order)
    {
        string? error = ValidateName(order.CustomerName)
            ?? ValidateName(order.ProductName)
            ?? ValidateQuantity(order.Quantity)
            ?? ValidateUnitPrice(order.UnitPrice);
        if (error is not null) return error;

        foreach (var rule in additionalRules)
        {
            error = rule(order);
            if (error is not null) return error;
        }
        return null;
    }
}
