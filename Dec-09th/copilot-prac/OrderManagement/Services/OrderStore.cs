using OrderManagement.Models;

namespace OrderManagement.Services;

interface IOrderStore
{
    // Adding an order advances the ID, so an ID is never reused.
    long NextOrderId { get; }
    IReadOnlyList<Order> GetOrders();
    Order? FindOrder(int id);
    void AddOrder(Order order);
}

class InMemoryOrderStore : IOrderStore
{
    private readonly List<Order> orders = new();
    public long NextOrderId { get; private set; } = 1;

    public IReadOnlyList<Order> GetOrders() => orders.AsReadOnly();

    public Order? FindOrder(int id) => orders.Find(o => o.OrderID == id);

    public void AddOrder(Order order)
    {
        orders.Add(order);
        NextOrderId++;
    }
}
