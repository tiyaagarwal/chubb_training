using OrderManagement.Models;

namespace OrderManagement.Services.DiscountStrategies;

class RegularCustomerDiscountStrategy : PercentageDiscountStrategy
{
    public override CustomerType CustomerType => CustomerType.Regular;
    public override decimal DiscountPercent => 0m;
}
