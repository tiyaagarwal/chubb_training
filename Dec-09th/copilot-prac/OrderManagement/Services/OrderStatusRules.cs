using OrderManagement.Models;

namespace OrderManagement.Services;

// Which status can follow which. Keeping the rules in one place means the service
// and the console menu never have to repeat them.
static class OrderStatusRules
{
    private static readonly Dictionary<OrderStatus, OrderStatus[]> allowedNext = new()
    {
        [OrderStatus.Pending] = [OrderStatus.Confirmed, OrderStatus.Cancelled],
        [OrderStatus.Confirmed] = [OrderStatus.Shipped, OrderStatus.Cancelled],
        [OrderStatus.Shipped] = [OrderStatus.Delivered],
        [OrderStatus.Delivered] = [],
        [OrderStatus.Cancelled] = []
    };

    public static IReadOnlyList<OrderStatus> NextStatuses(OrderStatus current) => allowedNext[current];

    public static bool CanChange(OrderStatus from, OrderStatus to) => allowedNext[from].Contains(to);
}
