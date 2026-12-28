using Microsoft.AspNetCore.Mvc;

namespace MvcDemo.Controllers
{
    // First stage of the class: an action does not always need a view.
    // When the return type is string, the text is sent to the browser as the response.
    // URLs: /plaintext, /plaintext/firstname, /plaintext/lastname
    public class PlainTextController : Controller
    {
        public string Index()
        {
            return "This is the Index page";
        }

        public string FirstName()
        {
            return "Rahul";
        }

        public string LastName()
        {
            return "Sharma";
        }
    }
}
