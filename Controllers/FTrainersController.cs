using AHUProject.Data;
using AHUProject.DTOs.Trainer;
using AHUProject.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]

    public class FTrainersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FTrainersController(AppDbContext context)
        {
            _context = context;
        }

        
        // 1) GET ALL TRAINERS
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var trainers = await _context.Employees
                .Where(e => !e.IsAdmin) // يظهر فقط المدربين
                .Select(e => new TrainerListDto
                {
                    Id = e.ID,
                    FullName = e.FirstName + " " + e.LastName,
                    Email = e.Email
                })
                .ToListAsync();

            return Ok(trainers);
        }


        // 2) ADD NEW TRAINER
        [HttpPost("Create")]
        public async Task<IActionResult> AddTrainer([FromBody] TrainerCreateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var trainer = new Employees
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Phone = dto.Phone,
                DepartmentID = dto.DepartmentId,

                IsAdmin = false,
                Password = BCrypt.Net.BCrypt.HashPassword("12345678")

            };

            await _context.Employees.AddAsync(trainer);
            await _context.SaveChangesAsync();

            return Ok("Trainer added successfully");
        }


        // 2) UPDATE TRAINER
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTrainer(int id, [FromBody] TrainerUpdateDto dto)
        {
            var trainer = await _context.Employees
                .FirstOrDefaultAsync(e => e.ID == id && !e.IsAdmin);

            if (trainer == null)
                return NotFound("Trainer not found");

            // تعديل فقط القيم اللي جاي من الفرونت
            if (!string.IsNullOrEmpty(dto.FirstName))
                trainer.FirstName = dto.FirstName;

            if (!string.IsNullOrEmpty(dto.LastName))
                trainer.LastName = dto.LastName;

            if (!string.IsNullOrEmpty(dto.Email))
                trainer.Email = dto.Email;

            if (!string.IsNullOrEmpty(dto.Phone))
                trainer.Phone = dto.Phone;

            if (dto.DepartmentId.HasValue)
                trainer.DepartmentID = dto.DepartmentId;

            await _context.SaveChangesAsync();

            return Ok("Trainer updated successfully");
        }








        // 3) DELETE TRAINER
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrainer(int id)
        {
            var trainer = await _context.Employees
                .FirstOrDefaultAsync(e => e.ID == id && !e.IsAdmin);

            if (trainer == null)
                return NotFound("Trainer not found");

            _context.Employees.Remove(trainer);
            await _context.SaveChangesAsync();

            return Ok("Trainer deleted successfully");
        }
    }
}
