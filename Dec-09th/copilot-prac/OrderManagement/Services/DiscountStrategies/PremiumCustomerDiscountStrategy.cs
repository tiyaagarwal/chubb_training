using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

class PremiumCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Premium;
    public override decimal DiscountPercent => 10m;
}
