using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

class CorporateCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Corporate;
    public override decimal DiscountPercent => 15m;
}
