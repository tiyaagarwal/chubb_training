using System.Globalization;
using Calculator;

Console.WriteLine("Simple Calculator");

while (true)
{
    Console.WriteLine();
    Console.WriteLine("1. Add");
    Console.WriteLine("2. Subtract");
    Console.WriteLine("3. Multiply");
    Console.WriteLine("4. Divide");
    Console.WriteLine("5. Modulus");
    Console.WriteLine("6. Exit");
    Console.Write("Choose an operation: ");

    string? choice = Console.ReadLine();
    if (choice is null || choice.Trim() == "6")
    {
        break;
    }

    if (choice.Trim() is not ("1" or "2" or "3" or "4" or "5"))
    {
        Console.WriteLine("Please choose an option from 1 to 6.");
        continue;
    }

    decimal? first = ReadNumber("Enter the first number: ");
    if (first is null) break;
    decimal? second = ReadNumber("Enter the second number: ");
    if (second is null) break;

    try
    {
        (string symbol, decimal result) = choice.Trim() switch
        {
            "1" => ("+", CalculatorEngine.Add(first.Value, second.Value)),
            "2" => ("-", CalculatorEngine.Subtract(first.Value, second.Value)),
            "3" => ("*", CalculatorEngine.Multiply(first.Value, second.Value)),
            "4" => ("/", CalculatorEngine.Divide(first.Value, second.Value)),
            _ => ("%", CalculatorEngine.Modulus(first.Value, second.Value))
        };
        Console.WriteLine($"{first:0.########} {symbol} {second:0.########} = {result:0.########}");
    }
    catch (DivideByZeroException ex)
    {
        Console.WriteLine(ex.Message);
    }
    catch (OverflowException)
    {
        Console.WriteLine("The result is too large.");
    }
}

static decimal? ReadNumber(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;
        if (decimal.TryParse(input, NumberStyles.Number, CultureInfo.InvariantCulture, out decimal value))
        {
            return value;
        }
        Console.WriteLine("Please enter a valid number.");
    }
}
