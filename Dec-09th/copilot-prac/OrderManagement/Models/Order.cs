namespace OrderManagement.Models;

class Order
{
    public int OrderID { get; init; }
    public string CustomerName { get; init; } = "";
    public string ProductName { get; init; } = "";
    public int Quantity { get; init; }
    public decimal UnitPrice { get; init; }
}
