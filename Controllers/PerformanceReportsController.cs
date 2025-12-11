using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AHUProject.Data;
using AHUProject.Models;

namespace AHUProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PerformanceReportsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PerformanceReportsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/PerformanceReports
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PerformanceReports>>> GetPerformanceReports()
        {
            return await _context.PerformanceReports.ToListAsync();
        }

        // GET: api/PerformanceReports/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PerformanceReports>> GetPerformanceReports(int id)
        {
            var performanceReports = await _context.PerformanceReports.FindAsync(id);

            if (performanceReports == null)
            {
                return NotFound();
            }

            return performanceReports;
        }

        // PUT: api/PerformanceReports/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPerformanceReports(int id, [FromBody] PerformanceReports performanceReport)
        {
            if (id != performanceReport.ID)
            {
                return BadRequest();
            }

            _context.Entry(performanceReport).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PerformanceReportsExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/PerformanceReports
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<PerformanceReports>> PostPerformanceReports([FromBody] PerformanceReports report)
        {
            _context.PerformanceReports.Add(report);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetPerformanceReports", new { id = report.ID }, report);
        }


        // DELETE: api/PerformanceReports/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePerformanceReports(int id)
        {
            var performanceReports = await _context.PerformanceReports.FindAsync(id);
            if (performanceReports == null)
            {
                return NotFound();
            }

            _context.PerformanceReports.Remove(performanceReports);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PerformanceReportsExists(int id)
        {
            return _context.PerformanceReports.Any(e => e.ID == id);
        }
    }
}
