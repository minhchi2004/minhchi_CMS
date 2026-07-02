using CMS.Data;
using Microsoft.AspNetCore.Mvc;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var products = _context.Products
                .OrderByDescending(p => p.Id)
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Description,
                    p.Price,
                    p.StockQuantity,
                    p.ImageUrl,
                    CategoryName = p.CategoryProduct.Name
                })
                .ToList();

            return Ok(products);
        }
        [HttpGet("latest")]
        public IActionResult GetLatest()
        {
            var products = _context.Products
                .OrderByDescending(p => p.Id)   // Mới nhất
                .Take(3)                        // Chỉ lấy 3 sản phẩm
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Description,
                    p.Price,
                    p.StockQuantity,
                    p.ImageUrl,
                    CategoryName = p.CategoryProduct.Name
                })
                .ToList();
            [HttpGet("search")]
            public IActionResult Search(string keyword)
            {
                if (string.IsNullOrWhiteSpace(keyword))
                {
                    return Ok(_context.Products.ToList());
                }

                var products = _context.Products
                    .Where(x => x.Name.Contains(keyword))
                    .ToList();

                return Ok(products);
            }

            return Ok(products);
        }
        }
    }
