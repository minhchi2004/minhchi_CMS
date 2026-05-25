using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore; // Thêm dòng này để dùng các hàm mở rộng của EF Core (như ToListAsync nếu cần)
using CMS.Data.Entities; // Kết nối tới các lớp thực thể dữ liệu
using CMS.Data; // Bắt buộc có để nhận diện lớp ApplicationDbContext

namespace CMS.Backend.Controllers
{
    public class CategoryController : Controller
    {
        private readonly ApplicationDbContext _context;

        // Cơ chế Dependency Injection (DI): Hệ thống tự động rót kết nối Database vào đây
        public CategoryController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: /Category
        public IActionResult Index()
        {
            // Lấy dữ liệu THẬT trực tiếp từ bảng Categories trong SQL Server
            var data = _context.Categories.ToList();

            // Truyền dữ liệu sang View để hiển thị lên trình duyệt
            return View(data);
        }
    }
}