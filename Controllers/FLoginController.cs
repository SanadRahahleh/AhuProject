using AHUProject.Data;
using AHUProject.DTOs.Login;
using AHUProject.Helpers;
using AHUProject.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FLoginController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public FLoginController(AppDbContext context, IConfiguration config)
        {
            _context = context;
            _config = config;
        }

        // POST: api/FLogin/login
        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login([FromBody]LoginRequestDto dto)
        {
            //  هل الإيميل موجود؟
            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.Email == dto.Email);

            if (employee == null)
                return Unauthorized("Invalid email or password");

            //  هل الباسورد صحيح؟ (باستخدام Bcrypt)
            bool validPassword = BCrypt.Net.BCrypt.Verify(dto.Password, employee.Password);

            if (!validPassword)
                return Unauthorized("Invalid email or password");

            //  هل هو Admin؟
            if (!employee.IsAdmin)
                return Unauthorized("Access denied");

            //  أنشئ التوكن
            var token = JwtHelper.CreateToken(employee, _config);

            //  رجع النتيجة للفرونت
            return Ok(new LoginResponseDto
            {
                Email = employee.Email,
                Token = token
            });
        }
    }
}
