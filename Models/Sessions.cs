using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AHUProject.Models
{
    public class Sessions
    {
        [Key]
        public int ID { get; set; }


        public int? CourseID { get; set; }

        // (Many Sessions ↔ One Course)
        public Courses? Course { get; set; }


        public int? AgendaID { get; set; }


        // (One Session ↔ One Agenda)
        public Agendas? Agenda { get; set; }



        public DateTimeOffset? StartDate { get; set; }

        public DateTimeOffset? EndDate { get; set; }



        [Range(1, 10, ErrorMessage = "Duration Per Day Must Be Between 1 and 10 Hours")]
        public double DurationPerDay { get; set; }

        // Record & PerformanceReport (One Session ↔ Many)
        public Records? Record { get; set; }
        public PerformanceReports? PerformanceReport { get; set; }


        public int? EmployeeID { get; set; }
        public Employees? Employee { get; set; }


    }
}
