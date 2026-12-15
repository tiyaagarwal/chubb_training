using OrderManagement.Models;

namespace OrderManagement.Services;

class OrderService
{
    private readonly IOrderStore store;
    private readonly OrderValidator validator;

    public OrderService(IOrderStore store, OrderValidator validator)
    {
        this.store = store;
        this.validator = validator;
    }

    public string? GetCreationError()
    {
        if (store.NextOrderId < 1)
        {
            return "Cannot create an order: the next order ID must be positive.";
        }
        if (store.NextOrderId > int.MaxValue)
        {
            return "Cannot create an order: no more order IDs are available.";
        }
        if (store.FindOrder((int)store.NextOrderId) is not null)
        {
            return $"Cannot create an order: order ID {store.NextOrderId} already exists.";
        }
        return null;
    }

    public Order? CreateOrder(
        string customerName, string productName, int quantity, decimal unitPrice, out string? error)
    {
        error = GetCreationError();
        if (error is not null) return null;

        var order = new Order
        {
            OrderID = (int)store.NextOrderId,
            CustomerName = customerName?.Trim() ?? "",
            ProductName = productName?.Trim() ?? "",
            Quantity = quantity,
            UnitPrice = unitPrice
        };
        error = validator.Validate(order);
        if (error is not null) return null;

        store.AddOrder(order);
        return order;
    }

    public IReadOnlyList<Order> GetOrders() => store.GetOrders();

    public Order? FindOrder(int id) => store.FindOrder(id);

    public bool CancelOrder(int id) => store.RemoveOrder(id);
}
