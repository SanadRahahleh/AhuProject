using AHUProject.Data;
using AHUProject.DTOs.AIReports;
using AHUProject.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FAIReportsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FAIReportsController(AppDbContext context)
        {
            _context = context;
        }



        [HttpGet]
        public async Task<ActionResult<IEnumerable<AIReportsDto>>> GetReports()
        {
            var reports = await _context.PerformanceReports
                .Include(r => r.Session)                  // نجيب الـ Session
                .ThenInclude(s => s.Course)           // ومنه الكورس (للاسم)
                .OrderByDescending(r => r.Session.StartDate)
                .Select(r => new AIReportsDto
                {
                    Id = r.ID,
                    SessionTitle = r.Session.Course != null
                        ? r.Session.Course.Name
                        : "Unknown Session",
                    SessionDate = r.Session.StartDate,
                    Summary = !string.IsNullOrEmpty(r.AIFeedback)
                        ? r.AIFeedback
                        : r.MissingTopics
                })
                .ToListAsync();

            return Ok(reports);
        }
    }
}
