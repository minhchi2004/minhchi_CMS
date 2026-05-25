using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")] // Đường dẫn sẽ có chữ api ở trước
    [ApiController]
    public class CategoryProductController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoryProductController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CategoryProduct>>> GetCategories()
        {
            // Lấy dữ liệu từ bảng CategoriesProducts trong Database của bạn
            return await _context.CategoriesProducts
                                 .Select(c => new CategoryProduct
                                 {
                                     Id = c.Id,
                                     Name = c.Name,
                                     Description = c.Description
                                 })
                                 .ToListAsync();
        }
    }
}