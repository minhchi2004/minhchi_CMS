using CMS.Data;
using Microsoft.AspNetCore.Mvc;
using CMS.Data.Entities;
using System.Security.Cryptography;
using System.Text;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CustomersController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var customers = _context.Customers
                .OrderByDescending(c => c.Id)
                .Select(c => new
                {
                    c.Id,
                    c.FullName,
                    c.Email,
                    c.Phone,
                    c.Address,
                    c.Password
                })
                .ToList();

            return Ok(customers);
        }
        // ĐĂNG KÝ KHÁCH HÀNG
        [HttpPost("register")]
        public IActionResult Register(Customer customer)
        {

            // 1. Kiểm tra Email trùng
            var emailExists = _context.Customers
                .Any(c => c.Email == customer.Email);


            if (emailExists)
            {
                return BadRequest(new
                {
                    message = "Email đã tồn tại!"
                });
            }



            // 2. Mã hóa mật khẩu
            customer.Password = HashPassword(customer.Password);



            // 3. Lưu khách hàng
            _context.Customers.Add(customer);

            _context.SaveChanges();



            return Ok(new
            {
                message = "Đăng ký thành công!"
            });
        }
        private string HashPassword(string password)
        {
            using SHA256 sha256 = SHA256.Create();


            byte[] bytes =
                Encoding.UTF8.GetBytes(password);


            byte[] hash =
                sha256.ComputeHash(bytes);


            return Convert.ToBase64String(hash);
        }
    }
}