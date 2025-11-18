using AHUProject.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HAudioController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public HAudioController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpPost("UploadAudio")]
        public async Task<IActionResult> UploadAudio(int sessionId, IFormFile audioFile)
        {
            if (audioFile == null || audioFile.Length == 0)
                return BadRequest("Audio file is required");

            var session = await _context.Sessions
                .AsNoTracking()
                .FirstOrDefaultAsync(s => s.ID == sessionId);

            if (session == null)
                return NotFound("Session not found");

            var folderPath = Path.Combine(_env.WebRootPath, "Uploads");
            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            var fileName = $"{Guid.NewGuid()}_{audioFile.FileName}";
            var filePath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await audioFile.CopyToAsync(stream);
            }

            return Ok(new
            {
                Message = "Audio uploaded successfully",
                FilePath = filePath,
                SessionID = sessionId
            });
        }

    }
}

