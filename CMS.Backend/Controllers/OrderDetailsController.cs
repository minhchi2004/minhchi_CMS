using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderDetailsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrderDetailsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var orderDetails = _context.OrderDetails
                .OrderByDescending(od => od.Id)
                .Select(od => new
                {
                    od.Id,
                    od.Quantity,
                    od.UnitPrice,
                    OrderId = od.Order.Id,
                    ProductName = od.Product.Name
                })
                .ToList();

            return Ok(orderDetails);
        }
    }
}