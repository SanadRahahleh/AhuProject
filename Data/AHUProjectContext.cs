using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using AHUProject.DTOs.Sessions;

namespace AHUProject.Data
{
    public class AHUProjectContext : DbContext
    {
        public AHUProjectContext (DbContextOptions<AHUProjectContext> options)
            : base(options)
        {
        }

        public DbSet<AHUProject.DTOs.Sessions.SessionListDto> SessionListDto { get; set; } = default!;
    }
}
