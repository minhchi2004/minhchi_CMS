using CMS.Backend.Services;
using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrdersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly EmailService _emailService;

        public OrdersController(
     ApplicationDbContext context,
     EmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // Lấy danh sách đơn hàng
        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _context.Orders
                .OrderByDescending(o => o.Id)
                .Select(o => new
                {
                    o.Id,
                    o.OrderDate,
                    o.Status,
                    o.Notes,
                    CustomerName = o.Customer.FullName
                })
                .ToList();

            return Ok(orders);
        }

        // Tạo đơn hàng từ React
        [HttpPost("create")]
        public IActionResult Create([FromBody] OrderRequest request)
        {
            try
            {
                var customer = new Customer
                {
                    FullName = request.FullName,
                    Phone = request.Phone,
                    Address = request.Address,
                    Email = request.Email,
                    Password = BCrypt.Net.BCrypt.HashPassword("123456")
                };

                _context.Customers.Add(customer);
                _context.SaveChanges();

                var order = new Order
                {
                    CustomerId = customer.Id,
                    OrderDate = DateTime.Now,
                    Status = 0,
                    Notes = ""
                };

                _context.Orders.Add(order);
                _context.SaveChanges();

                foreach (var item in request.Items)
                {
                    var detail = new OrderDetail
                    {
                        OrderId = order.Id,
                        ProductId = item.Id,
                        Quantity = item.Quantity,
                        UnitPrice = item.Price
                    };

                    _context.OrderDetails.Add(detail);
                }

                _context.SaveChanges();
                string body = $@"
<h2>Đặt hàng thành công</h2>

<p>Xin chào <b>{customer.FullName}</b>,</p>

<p>Cảm ơn bạn đã mua hàng tại <b>LuxeGlasses</b>.</p>

<p><b>Mã đơn hàng:</b> {order.Id}</p>

<p><b>Địa chỉ giao hàng:</b> {customer.Address}</p>

<p><b>Số điện thoại:</b> {customer.Phone}</p>

<p>Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>

<p>Trân trọng!</p>
";

              
                return Ok(new
                {
                    success = true,
                    message = "Đặt hàng thành công",
                    orderId = order.Id
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }

    public class OrderRequest
    {
        public string FullName { get; set; }

        public string Phone { get; set; }

        public string Address { get; set; }

        public string Email { get; set; }
        public List<OrderItemRequest> Items { get; set; }
    }

    public class OrderItemRequest
    {
        public int Id { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }
    }
}