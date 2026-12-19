using System.Globalization;
using OrderManagement.Models;
using OrderManagement.Services;
using OrderManagement.Services.DiscountStrategies;

var discounts = new DiscountCalculator(
[
    new RegularCustomerDiscountStrategy(),
    new PremiumCustomerDiscountStrategy(),
    new CorporateCustomerDiscountStrategy()
]);
var orderService = new OrderService(new InMemoryOrderStore(), new OrderValidator(), discounts);

while (true)
{
    Console.WriteLine();
    Console.WriteLine("Order Management");
    Console.WriteLine("1. Create an order");
    Console.WriteLine("2. Display all orders");
    Console.WriteLine("3. Search for an order by ID");
    Console.WriteLine("4. Cancel an order");
    Console.WriteLine("5. Update order status");
    Console.WriteLine("6. Exit");
    Console.Write("Choose an option: ");

    string? choice = Console.ReadLine();
    if (choice is null || choice.Trim() == "6")
    {
        break;
    }

    switch (choice.Trim())
    {
        case "1":
            string? creationError = orderService.GetCreationError();
            if (creationError is not null)
            {
                Console.WriteLine(creationError);
                break;
            }

            string? customer = ReadRequiredText("Customer name: ");
            if (customer is null) return;
            CustomerType? customerType = ReadCustomerType();
            if (customerType is null) return;
            string? product = ReadRequiredText("Product name: ");
            if (product is null) return;
            int? quantity = ReadPositiveInt("Quantity: ");
            if (quantity is null) return;
            decimal? unitPrice = ReadUnitPrice();
            if (unitPrice is null) return;

            Order? order = orderService.CreateOrder(
                customer, customerType.Value, product, quantity.Value, unitPrice.Value, out creationError);
            if (order is null)
            {
                Console.WriteLine(creationError);
                break;
            }
            Console.WriteLine($"Order {order.OrderID} created. Total to pay: {order.Total:0.00}");
            break;

        case "2":
            IReadOnlyList<Order> orders = orderService.GetOrders();
            if (orders.Count == 0)
            {
                Console.WriteLine("No orders found.");
            }
            else
            {
                foreach (Order existingOrder in orders)
                {
                    DisplayOrder(existingOrder);
                }
            }
            break;

        case "3":
            int? searchId = ReadPositiveInt("Order ID to search: ");
            if (searchId is null) return;
            Order? foundOrder = orderService.FindOrder(searchId.Value);
            if (foundOrder is null)
            {
                Console.WriteLine($"Order {searchId} not found.");
            }
            else
            {
                DisplayOrder(foundOrder);
            }
            break;

        case "4":
            int? cancelId = ReadPositiveInt("Order ID to cancel: ");
            if (cancelId is null) return;
            if (!orderService.CancelOrder(cancelId.Value, out string? cancelError))
            {
                Console.WriteLine(cancelError);
            }
            else
            {
                Console.WriteLine($"Order {cancelId} cancelled.");
            }
            break;

        case "5":
            int? statusId = ReadPositiveInt("Order ID to update: ");
            if (statusId is null) return;
            Order? orderToUpdate = orderService.FindOrder(statusId.Value);
            if (orderToUpdate is null)
            {
                Console.WriteLine($"Order {statusId} not found.");
                break;
            }
            IReadOnlyList<OrderStatus> nextStatuses = OrderStatusRules.NextStatuses(orderToUpdate.Status);
            if (nextStatuses.Count == 0)
            {
                Console.WriteLine($"Order {statusId} is {orderToUpdate.Status} and cannot change any more.");
                break;
            }
            Console.WriteLine($"Order {statusId} is {orderToUpdate.Status}. Move it to:");
            for (int i = 0; i < nextStatuses.Count; i++)
            {
                Console.WriteLine($"{i + 1}. {nextStatuses[i]}");
            }
            int? statusChoice = ReadChoice("Choose a status: ", nextStatuses.Count);
            if (statusChoice is null) return;
            if (orderService.UpdateStatus(statusId.Value, nextStatuses[statusChoice.Value - 1], out string? statusError))
            {
                Console.WriteLine($"Order {statusId} is now {orderToUpdate.Status}.");
            }
            else
            {
                Console.WriteLine(statusError);
            }
            break;

        default:
            Console.WriteLine("Please choose an option from 1 to 6.");
            break;
    }
}

static string? ReadRequiredText(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;
        if (OrderValidator.ValidateName(input) is null) return input.Trim();
        Console.WriteLine("A value is required.");
    }
}

static int? ReadPositiveInt(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;
        if (int.TryParse(input, out int value) && OrderValidator.ValidateQuantity(value) is null) return value;
        Console.WriteLine("Please enter a positive whole number.");
    }
}

static int? ReadChoice(string prompt, int count)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;
        if (int.TryParse(input, out int value) && value >= 1 && value <= count) return value;
        Console.WriteLine($"Please enter a number from 1 to {count}.");
    }
}

static CustomerType? ReadCustomerType()
{
    Console.WriteLine("Customer type:");
    Console.WriteLine("1. Regular (no discount)");
    Console.WriteLine("2. Premium (10% discount)");
    Console.WriteLine("3. Corporate (15% discount)");
    int? choice = ReadChoice("Choose a customer type: ", 3);
    return choice is null ? null : (CustomerType)choice.Value;
}

static decimal? ReadUnitPrice()
{
    while (true)
    {
        Console.Write("Unit price: ");
        string? input = Console.ReadLine();
        if (input is null) return null;
        if (decimal.TryParse(input, NumberStyles.Number, CultureInfo.CurrentCulture, out decimal price)
            && OrderValidator.ValidateUnitPrice(price) is null)
        {
            return price;
        }
        Console.WriteLine("Please enter a valid non-negative price.");
    }
}

static void DisplayOrder(Order order)
{
    Console.WriteLine(
        $"OrderID: {order.OrderID}, CustomerName: {order.CustomerName} ({order.CustomerType}), " +
        $"ProductName: {order.ProductName}, Quantity: {order.Quantity}, UnitPrice: {order.UnitPrice:0.00}, " +
        $"Subtotal: {order.Subtotal:0.00}, Discount: {order.DiscountPercent:0.##}% ({order.DiscountAmount:0.00} off), " +
        $"Total: {order.Total:0.00}, Status: {order.Status}");
}

