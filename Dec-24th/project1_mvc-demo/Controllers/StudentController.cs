using Microsoft.AspNetCore.Mvc;
using MvcDemo.Models;

// StudentController is a class, and it is called a controller because it inherits from
// the base class Controller.
//
// Routing:
//  - The word "Controller" is removed from the class name, so StudentController is
//    reached with /student.
//  - Routing is not case sensitive, so /Student and /student reach the same controller.
//  - The default route is {controller=Home}/{action=Index}/{id?}, so /student runs Index()
//    and /student/firstname runs FirstName().
//
// An action is a public method whose return type is IActionResult. Right click inside the
// action and choose Add View to create the matching .cshtml (Razor) file in Views/Student.
public class StudentController : Controller
{
    // Strongly typed view: a Student object is passed to the view with View(student).
    // The view declares @model Student and reads the properties from Model.
    public IActionResult Index()
    {
        Student student = new Student
        {
            Id = 101,
            Name = "Rahul",
            Course = "C#",
            Marks = 85
        };

        return View(student);
    }

    // Actions that return a view. The view has the same name as the action:
    // Views/Student/FirstName.cshtml and Views/Student/LastName.cshtml.
    public IActionResult FirstName()
    {
        return View();
    }

    public IActionResult LastName()
    {
        return View();
    }

    // ViewData: a dictionary with string keys. The values are stored as object.
    public IActionResult ViewDataDetails()
    {
        ViewData["Name"] = "Rahul";
        ViewData["Age"] = 22;
        ViewData["Course"] = "Computer Science";
        ViewData["Marks"] = 85;

        return View();
    }

    // ViewData with a list. The view has to cast the value back to List<string>
    // because ViewData returns object.
    public IActionResult ViewDataList()
    {
        List<string> students = new List<string>
        {
            "Rahul",
            "Priya",
            "Amit",
            "Sneha"
        };

        ViewData["Students"] = students;

        return View();
    }

    // ViewBag: a dynamic wrapper over the same storage as ViewData.
    // Properties are created when they are assigned, and no key strings or casts are needed.
    public IActionResult ViewBagDetails()
    {
        ViewBag.Name = "Rahul";
        ViewBag.Age = 22;
        ViewBag.Course = "Computer Science";
        ViewBag.Marks = 85;

        return View();
    }

    // ViewBag with a list. The view can loop over ViewBag.Students directly.
    public IActionResult ViewBagList()
    {
        List<string> students = new List<string>
        {
            "Rahul",
            "Priya",
            "Amit",
            "Sneha"
        };

        ViewBag.Students = students;

        return View();
    }

    // ViewData and ViewBag last for one request only, so they are lost on a redirect.
    // TempData is kept until it is read, so the message reaches Details() after the redirect.
    public IActionResult Register()
    {
        ViewData["Name"] = "Rahul";

        ViewBag.Course = "C#";

        TempData["Message"] = "Student registered successfully";

        return RedirectToAction("Details");
    }

    public IActionResult Details()
    {
        return View();
    }
}
