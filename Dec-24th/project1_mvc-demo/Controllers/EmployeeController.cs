using Microsoft.AspNetCore.Mvc;
using MvcDemo.Models;

namespace MvcDemo.Controllers
{
    public class EmployeeController : Controller
    {
        // All employees
        public IActionResult Index()
        {
            List<Employee> employees = EmployeeData.GetAll();

            return View(employees);
        }

        // Employees grouped by department
        public IActionResult Department()
        {
            var groups = EmployeeData.GetAll()
                .GroupBy(e => e.Department)
                .OrderBy(g => g.Key)
                .ToList();

            return View(groups);
        }

        // Employees sorted by salary, with totals
        public IActionResult Salary()
        {
            var employees = EmployeeData.GetAll()
                .OrderByDescending(e => e.Salary)
                .ToList();

            ViewBag.Total = employees.Sum(e => e.Salary);
            ViewBag.Average = employees.Average(e => e.Salary);
            ViewBag.Highest = employees.Max(e => e.Salary);

            return View(employees);
        }
    }
}
