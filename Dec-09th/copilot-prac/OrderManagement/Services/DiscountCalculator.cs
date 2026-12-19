using OrderManagement.Models;
using OrderManagement.Services.DiscountStrategies;

namespace OrderManagement.Services;

// Picks the right strategy for a customer type.
// Open/Closed principle: a new customer type needs a new strategy class and one more entry
// in the list given to this constructor, and nothing in this class changes.
class DiscountCalculator
{
    private readonly IReadOnlyDictionary<CustomerType, IDiscountStrategy> strategies;

    public DiscountCalculator(IEnumerable<IDiscountStrategy> strategies)
    {
        this.strategies = strategies.ToDictionary(s => s.CustomerType);
    }

    public IDiscountStrategy GetStrategy(CustomerType customerType) =>
        strategies.TryGetValue(customerType, out IDiscountStrategy? strategy)
            ? strategy
            : throw new ArgumentOutOfRangeException(
                nameof(customerType), customerType, "No discount strategy is registered for this customer type.");
}
