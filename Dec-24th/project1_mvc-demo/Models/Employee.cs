namespace MvcDemo.Models
{
    public class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Department { get; set; } = "";
        public decimal Salary { get; set; }
    }

    public static class EmployeeData
    {
        public static List<Employee> GetAll()
        {
            return new List<Employee>()
            {
                new Employee { Id = 101, Name = "Rahul", Department = "IT", Salary = 60000 },
                new Employee { Id = 102, Name = "Priya", Department = "HR", Salary = 45000 },
                new Employee { Id = 103, Name = "Amit", Department = "IT", Salary = 80000 },
                new Employee { Id = 104, Name = "Sneha", Department = "HR", Salary = 50000 },
                new Employee { Id = 105, Name = "Kiran", Department = "Finance", Salary = 70000 }
            };
        }
    }
}
