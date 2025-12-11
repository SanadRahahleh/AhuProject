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
    public class AgendasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AgendasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Agendas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Agendas>>> GetAgendas()
        {
            return await _context.Agendas.ToListAsync();
        }

        // GET: api/Agendas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Agendas>> GetAgendas(int id)
        {
            var agendas = await _context.Agendas.FindAsync(id);

            if (agendas == null)
            {
                return NotFound();
            }

            return agendas;
        }

        // PUT: api/Agendas/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAgendas(int id, [FromBody] Agendas agenda)
        {
            if (id != agenda.ID)
            {
                return BadRequest();
            }

            _context.Entry(agenda).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!AgendasExists(id))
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

        // POST: api/Agendas
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Agendas>> PostAgenda([FromBody] Agendas agenda)
        {
            _context.Agendas.Add(agenda);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAgendas), new { id = agenda.ID }, agenda);
        }



        // DELETE: api/Agendas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAgendas(int id)
        {
            var agendas = await _context.Agendas.FindAsync(id);
            if (agendas == null)
            {
                return NotFound();
            }

            _context.Agendas.Remove(agendas);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool AgendasExists(int id)
        {
            return _context.Agendas.Any(e => e.ID == id);
        }
    }
}
