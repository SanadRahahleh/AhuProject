using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AHUProject.Models
{
    public class Departments
    {
        [Key]
        public int ID { get; set; }

        [Required(ErrorMessage = "Department name is required")]
        public string Name { get; set; }

        // (One Department → Many Employees)
        public ICollection<Employees>? Employees { get; set; }

        // (One Department → Many Courses)
        public ICollection<Courses>? Courses { get; set; }
    }
}
