using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

// Strategy pattern: every customer type has its own discount rule behind this interface.
interface IDiscountStrategy
{
    CustomerType CustomerType { get; }
    decimal DiscountPercent { get; }
    decimal CalculateDiscount(decimal subtotal);
}
