using AHUProject.Data;
using AHUProject.DTOs.Courses;
using AHUProject.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]

    public class FCoursesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FCoursesController(AppDbContext context)
        {
            _context = context;
        }




        // GET: api/FCourses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CoursesListDto>>> GetCourses()
        {
            var courses = await _context.Courses
                .OrderBy(c => c.ID)
                .Select(c => new CoursesListDto
                {
                    Id = c.ID,
                    Name = c.Name,
                    Level = c.Level,
                    Duration = c.Duration
                })
                .ToListAsync();

            return Ok(courses);
        }



        // POST: api/FCourses
        [HttpPost("Create")]
        public async Task<ActionResult<CoursesListDto>> CreateCourse(CreateCourseDto dto)
        {
            var departmentExists = await _context.Departments
                .AnyAsync(d => d.ID == dto.DepartmentId);

            if (!departmentExists)
                return BadRequest("Invalid DepartmentId");

            var course = new Courses
            {
                Name = dto.Name,
                Level = dto.Level,
                Duration = dto.Duration,
                DepartmentID = dto.DepartmentId
            };

            _context.Courses.Add(course);
            await _context.SaveChangesAsync();   

            
            var result = new CoursesListDto
            {
                Id = course.ID,
                Name = course.Name,
                Level = course.Level,
                Duration = course.Duration
            };

            return CreatedAtAction(nameof(GetCourses), new { id = result.Id }, result);
        }
    }
}
