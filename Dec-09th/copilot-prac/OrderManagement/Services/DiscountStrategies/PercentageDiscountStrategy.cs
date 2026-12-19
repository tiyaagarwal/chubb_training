using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

// Shared logic for the strategies that give a fixed percentage off the order subtotal.
abstract class PercentageDiscountStrategy : IDiscountStrategy
{
    public abstract CustomerType CustomerType { get; }
    public abstract decimal DiscountPercent { get; }

    public decimal CalculateDiscount(decimal subtotal) =>
        Math.Round(subtotal * DiscountPercent / 100m, 2, MidpointRounding.AwayFromZero);
}
