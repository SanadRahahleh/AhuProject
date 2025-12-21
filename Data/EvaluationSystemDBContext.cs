using Microsoft.EntityFrameworkCore;
using AHUProject.Models;

namespace AHUProject.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext() { }

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                optionsBuilder.UseSqlServer(
                    "Server=.;Database=EvaluationSystem;Trusted_Connection=True;TrustServerCertificate=True;");
            }
        }

        public DbSet<Employees> Employees { get; set; }
        public DbSet<Departments> Departments { get; set; }
        public DbSet<Courses> Courses { get; set; }
        public DbSet<Sessions> Sessions { get; set; }
        public DbSet<Agendas> Agendas { get; set; }
        public DbSet<Records> Records { get; set; }
        public DbSet<PerformanceReports> PerformanceReports { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            //  Employee <-> Manager (Self Relation)
            modelBuilder.Entity<Employees>()
                .HasOne(e => e.Manager)
                .WithMany(m => m.Subordinates)
                .HasForeignKey(e => e.ManagerID)
                .OnDelete(DeleteBehavior.Restrict);



            //  Department <-> Employee (1 : Many)
            modelBuilder.Entity<Employees>()
                .HasOne(e => e.Department)
                .WithMany(d => d.Employees)
                .HasForeignKey(e => e.DepartmentID)
                .OnDelete(DeleteBehavior.Restrict);



            //  Department <-> Course (1 : Many)
            modelBuilder.Entity<Courses>()
                .HasOne(c => c.Department)
                .WithMany(d => d.Courses)
                .HasForeignKey(c => c.DepartmentID)
                .OnDelete(DeleteBehavior.Restrict);



            //  Course <-> Session (1 : Many)
            modelBuilder.Entity<Sessions>()
                .HasOne(s => s.Course)
                .WithMany(c => c.Sessions)
                .HasForeignKey(s => s.CourseID)
                .OnDelete(DeleteBehavior.Cascade);



            //  Employee <-> Session (1 : Many)
            modelBuilder.Entity<Sessions>()
                .HasOne(s => s.Employee)
                .WithMany(e => e.Sessions)
                .HasForeignKey(s => s.EmployeeID)
                .OnDelete(DeleteBehavior.Restrict);



            //  Session <-> Agenda (1 : 1)
            modelBuilder.Entity<Sessions>()
                .HasOne(s => s.Agenda)
                .WithOne(a => a.Session)
                .HasForeignKey<Agendas>(a => a.SessionID)
                .OnDelete(DeleteBehavior.Cascade);



            //  Session <-> Record (1 : 1)
            modelBuilder.Entity<Sessions>()
                .HasOne(s => s.Record)
                .WithOne(r => r.Session)
                .HasForeignKey<Records>(r => r.SessionID)
                .OnDelete(DeleteBehavior.Cascade);



            //  Session <-> PerformanceReport (1 : 1)
            modelBuilder.Entity<Sessions>()
                .HasOne(s => s.PerformanceReport)
                .WithOne(p => p.Session)
                .HasForeignKey<PerformanceReports>(p => p.SessionID)
                .OnDelete(DeleteBehavior.Cascade);



            // Record <-> Agenda (1 : Many)
            modelBuilder.Entity<Agendas>()
                .HasOne(a => a.Record)
                .WithMany(r => r.Agendas)
                .HasForeignKey(a => a.RecordID)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
