namespace OrderManagement.Models;

class Order
{
    public int OrderID { get; init; }
    public string CustomerName { get; init; } = "";
    public CustomerType CustomerType { get; init; } = CustomerType.Regular;
    public string ProductName { get; init; } = "";
    public int Quantity { get; init; }
    public decimal UnitPrice { get; init; }

    // set once when the order is created, using the discount strategy of the customer type
    public decimal DiscountPercent { get; init; }
    public decimal DiscountAmount { get; init; }

    // the only part of an order that changes after creation
    public OrderStatus Status { get; set; } = OrderStatus.Pending;

    public decimal Subtotal => Quantity * UnitPrice;
    public decimal Total => Subtotal - DiscountAmount;
}
