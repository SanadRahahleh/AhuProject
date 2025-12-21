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

        // ======================
        // GET: /api/Hardware/ping
        // ======================
        [HttpGet("ping")]
        public IActionResult Ping()
        {
            return Ok("Hardware API is running");
        }

        // =====================================
        // POST: /api/Hardware/UploadSessionAudio
        // =====================================
        [HttpPost("UploadSessionAudio")]
        [RequestSizeLimit(700_000_000)]
        public async Task<IActionResult> UploadSessionAudio([FromForm] UploadTrainerAudioDto dto)
        {
            // 🛑 حماية: التأكد أن التاريخ وصل
            if (dto.StartDate == default || dto.EndDate == default)
                return BadRequest("StartDate or EndDate not received correctly from hardware.");

            // ✅ توحيد للـ UTC (لأن السيشنات مخزنة UTC)
            var startUtc = dto.StartDate.ToUniversalTime();
            var endUtc = dto.EndDate.ToUniversalTime();

            // 1️⃣ تحقق من المدرب
            var trainer = await _context.Employees
                .FirstOrDefaultAsync(e => e.ID == dto.TrainerId);

            if (trainer == null)
                return BadRequest("Invalid TrainerId");

            // 2️⃣ تحقق من ملف الصوت
            if (dto.Audio == null || dto.Audio.Length == 0)
                return BadRequest("Audio file is required");

            // 3️⃣ حساب ± 15 دقيقة (UTC)
            var startLower = startUtc.AddMinutes(-15);
            var startUpper = startUtc.AddMinutes(15);

            var endLower = endUtc.AddMinutes(-15);
            var endUpper = endUtc.AddMinutes(15);

            // 4️⃣ جلب السيشن (حسب المدرب + وقت السيشن ضمن الهامش)
            var session = await _context.Sessions
                .Where(s => s.EmployeeID == dto.TrainerId)
                .Where(s =>
                    s.StartDate >= startLower && s.StartDate <= startUpper &&
                    s.EndDate >= endLower && s.EndDate <= endUpper
                )
                .OrderBy(s => s.StartDate)
                .FirstOrDefaultAsync();

            if (session == null)
                return BadRequest("No matching session found within ±15 minutes.");

            // 5️⃣ حفظ الملف
            var rootPath = _env.WebRootPath;
            var sessionFolder = Path.Combine(rootPath, "records", $"session_{session.ID}");
            Directory.CreateDirectory(sessionFolder);

            var extension = Path.GetExtension(dto.Audio.FileName);
            if (string.IsNullOrWhiteSpace(extension))
                extension = ".mp3";

            var fileName = $"session_{session.ID}_{DateTime.UtcNow:yyyyMMdd_HHmmss}_{Guid.NewGuid()}{extension}";
            var physicalPath = Path.Combine(sessionFolder, fileName);

            using (var stream = new FileStream(physicalPath, FileMode.Create))
            {
                await dto.Audio.CopyToAsync(stream);
            }

            var relativePath = $"/records/session_{session.ID}/{fileName}";

            // 6️⃣ إنشاء Record (UTC)
            var record = new Records
            {
                Data = relativePath,
                CreatedAt = DateTimeOffset.UtcNow,
                SessionID = session.ID,
                StartTime = startUtc,
                EndTime = endUtc
            };

            _context.Records.Add(record);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                trainerId = dto.TrainerId,
                sessionId = session.ID,
                recordId = record.ID,
                fileUrl = relativePath,
                startUtc = record.StartTime,
                endUtc = record.EndTime,
                createdAtUtc = record.CreatedAt,
                message = "Session audio uploaded and linked successfully"
            });
        }

    }
}

