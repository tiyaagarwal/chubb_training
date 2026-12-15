using OrderManagement.Models;

namespace OrderManagement.Services;

interface IOrderStore
{
    // Adding an order advances the ID; removing one must not reuse it.
    long NextOrderId { get; }
    IReadOnlyList<Order> GetOrders();
    Order? FindOrder(int id);
    void AddOrder(Order order);
    bool RemoveOrder(int id);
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

    public bool RemoveOrder(int id)
    {
        Order? order = FindOrder(id);
        return order is not null && orders.Remove(order);
    }
}
