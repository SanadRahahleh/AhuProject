using AHUProject.Data;
using AHUProject.DTOs.Sessions;
using AHUProject.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class FSessionsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FSessionsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/FSessions
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SessionListDto>>> GetSessions()
        {
            var sessions = await _context.Sessions
                .Include(s => s.Course)
                .Include(s => s.Employee)
                .OrderByDescending(s => s.StartDate)
                .Select(s => new SessionListDto
                {
                    Id = s.ID,

                    Course = s.Course != null
                        ? s.Course.Name
                        : "Unknown Course",

                    Trainer = s.Employee != null
                        ? $"{s.Employee.FirstName} {s.Employee.LastName}"
                        : "Unknown Trainer",

                    StartDate = s.StartDate,
                    EndDate = s.EndDate,
                    DurationPerDay = s.DurationPerDay
                })
                .ToListAsync();

            return Ok(sessions);
        }



        [HttpPost("Create")]
        public async Task<ActionResult> CreateSession([FromBody] CreateSessionDto dto)
        {
            // تأكيد أن الكورس موجود
            var courseExists = await _context.Courses.AnyAsync(c => c.ID == dto.CourseId);
            if (!courseExists)
                return BadRequest("Invalid CourseId");

            // تأكيد أن المدرب موجود
            var employeeExists = await _context.Employees.AnyAsync(e => e.ID == dto.EmployeeId);
            if (!employeeExists)
                return BadRequest("Invalid EmployeeId");

            // إنشاء سيشن جديد
            var session = new Sessions
            {
                CourseID = dto.CourseId,
                EmployeeID = dto.EmployeeId,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                DurationPerDay = dto.DurationPerDay
            };

            _context.Sessions.Add(session);
            await _context.SaveChangesAsync(); // هنا يتولد ID

            return Ok(new
            {
                message = "Session created successfully",
                sessionId = session.ID
            });
        }


    }
}
