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
    public class RecordsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RecordsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Records
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Records>>> GetRecords()
        {
            return await _context.Records.ToListAsync();
        }

        // GET: api/Records/id
        [HttpGet("{id}")]
        public async Task<ActionResult<Records>> GetRecords(int id)
        {
            var records = await _context.Records.FindAsync(id);

            if (records == null)
            {
                return NotFound();
            }

            return records;
        }

        // PUT: api/Records/id
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutRecords(int id, [FromBody] Records record)
        {
            if (id != record.ID)
            {
                return BadRequest();
            }

            _context.Entry(record).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!RecordsExists(id))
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

        // POST: api/Records
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        // POST: api/Records
        [HttpPost]
        public async Task<ActionResult<Records>> PostRecords([FromBody] Records record)
        {
            _context.Records.Add(record);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetRecords", new { id = record.ID }, record);
        }


        // DELETE: api/Records/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRecords(int id)
        {
            var records = await _context.Records.FindAsync(id);
            if (records == null)
            {
                return NotFound();
            }

            _context.Records.Remove(records);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool RecordsExists(int id)
        {
            return _context.Records.Any(e => e.ID == id);
        }
    }
}
