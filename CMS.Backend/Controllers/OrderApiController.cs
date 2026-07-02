using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrderApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult CreateOrder([FromBody] CheckoutRequest request)
        {
            try
            {
                var customer = new Customer
                {
                    FullName = request.FullName,
                    Email = request.Email,
                    Phone = request.Phone,
                    Address = request.Address,
                    Password = "123456"
                };

                _context.Customers.Add(customer);
                _context.SaveChanges();

                var order = new Order
                {
                    CustomerId = customer.Id,
                    Status = 0,
                    OrderDate = DateTime.Now
                };

                _context.Orders.Add(order);
                _context.SaveChanges();

                foreach (var item in request.Items)
                {
                    _context.OrderDetails.Add(
                        new OrderDetail
                        {
                            OrderId = order.Id,
                            ProductId = item.ProductId,
                            Quantity = item.Quantity,
                            UnitPrice = item.Price
                        }
                    );
                }

                _context.SaveChanges();

                return Ok(new
                {
                    success = true,
                    orderId = order.Id
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }

    public class CheckoutRequest
    {
        public string FullName { get; set; }

        public string Email { get; set; }

        public string Phone { get; set; }

        public string Address { get; set; }

        public List<CheckoutItem> Items { get; set; }
    }

    public class CheckoutItem
    {
        public int ProductId { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }
    }
}