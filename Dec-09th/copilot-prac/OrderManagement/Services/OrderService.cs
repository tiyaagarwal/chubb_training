using OrderManagement.Models;
using OrderManagement.Services.DiscountStrategies;

namespace OrderManagement.Services;

class OrderService
{
    private readonly IOrderStore store;
    private readonly OrderValidator validator;
    private readonly DiscountCalculator discounts;

    public OrderService(IOrderStore store, OrderValidator validator, DiscountCalculator discounts)
    {
        this.store = store;
        this.validator = validator;
        this.discounts = discounts;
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
        string customerName, CustomerType customerType, string productName,
        int quantity, decimal unitPrice, out string? error)
    {
        error = GetCreationError();
        if (error is not null) return null;

        error = OrderValidator.ValidateCustomerType(customerType);
        if (error is not null) return null;
        // the strategy for this customer type decides the discount
        IDiscountStrategy strategy = discounts.GetStrategy(customerType);

        // first check the values the user typed, then add the discount to the final order
        var draft = new Order
        {
            OrderID = (int)store.NextOrderId,
            CustomerName = customerName?.Trim() ?? "",
            CustomerType = customerType,
            ProductName = productName?.Trim() ?? "",
            Quantity = quantity,
            UnitPrice = unitPrice
        };
        error = validator.Validate(draft);
        if (error is not null) return null;

        var order = new Order
        {
            OrderID = draft.OrderID,
            CustomerName = draft.CustomerName,
            CustomerType = draft.CustomerType,
            ProductName = draft.ProductName,
            Quantity = draft.Quantity,
            UnitPrice = draft.UnitPrice,
            DiscountPercent = strategy.DiscountPercent,
            DiscountAmount = strategy.CalculateDiscount(draft.Subtotal)
        };

        store.AddOrder(order);
        return order;
    }

    public IReadOnlyList<Order> GetOrders() => store.GetOrders();

    public Order? FindOrder(int id) => store.FindOrder(id);

    public bool UpdateStatus(int id, OrderStatus newStatus, out string? error)
    {
        Order? order = store.FindOrder(id);
        if (order is null)
        {
            error = $"Order {id} not found.";
            return false;
        }
        if (!OrderStatusRules.CanChange(order.Status, newStatus))
        {
            error = $"Order {id} is {order.Status} and cannot change to {newStatus}.";
            return false;
        }

        order.Status = newStatus;
        error = null;
        return true;
    }

    // an order is never deleted: cancelling only moves it to the Cancelled status
    public bool CancelOrder(int id, out string? error) => UpdateStatus(id, OrderStatus.Cancelled, out error);
}
