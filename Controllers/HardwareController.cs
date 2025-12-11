using AHUProject.Data;
using AHUProject.DTOs.Audio;
using AHUProject.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Hosting;
using System.IO;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HardwareController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public HardwareController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpPost("UploadSessionAudio")]
        [RequestSizeLimit(300_000_000)] // اختياري: للسماح بملف كبير (حتى ~300MB)
        public async Task<IActionResult> UploadSessionAudio([FromForm] UploadTrainerAudioDto dto)
        {
            // 1) تأكد من الكوتش
            var trainer = await _context.Employees
                .FirstOrDefaultAsync(e => e.ID == dto.TrainerId);

            if (trainer == null)
                return BadRequest("Invalid TrainerId");

            // 2) تأكد من الملف
            if (dto.Audio == null || dto.Audio.Length == 0)
                return BadRequest("Audio file is required");

            // 3) دور على السيشن اللي مطابقة للبيانات
            var session = await _context.Sessions
                .FirstOrDefaultAsync(s =>
                    s.EmployeeID == dto.TrainerId &&
                    s.StartDate == dto.StartDate &&
                    s.EndDate == dto.EndDate
                );

            if (session == null)
            {
                return BadRequest("No matching session found for given trainer and dates.");
            }

            // 4) حدد فولدر التخزين: wwwroot/records/session_{SessionID}
            var rootPath = _env.WebRootPath;
            var sessionFolder = Path.Combine(rootPath, "records", $"session_{session.ID}");
            Directory.CreateDirectory(sessionFolder);

            var extension = Path.GetExtension(dto.Audio.FileName); // .mp3
            var fileName = $"session_{session.ID}_{DateTime.Now:yyyyMMdd_HHmmss}_{Guid.NewGuid()}{extension}";
            var physicalPath = Path.Combine(sessionFolder, fileName);

            using (var stream = new FileStream(physicalPath, FileMode.Create))
            {
                await dto.Audio.CopyToAsync(stream);
            }

            var relativePath = $"/records/session_{session.ID}/{fileName}";

            // 5) أنشئ Record مربوط بالسيشن
            var record = new Records
            {
                Data = relativePath,
                CreatedAt = DateTime.Now,
                SessionID = session.ID
            };

            _context.Records.Add(record);
            await _context.SaveChangesAsync();

            // 6) الرد
            return Ok(new
            {
                trainerId = trainer.ID,
                sessionId = session.ID,
                recordId = record.ID,
                fileUrl = relativePath,
                message = "Session audio uploaded and linked successfully"
            });
        }
    }
}
