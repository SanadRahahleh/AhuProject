using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AHUProject.Models
{
    public class Courses
    {
        [Key]
        public int ID { get; set; }



        [Required(ErrorMessage = "Course name is required")]
        public string Name { get; set; }


        public string  Level { get; set; }


        public int Duration { get; set; }


        public int DepartmentID { get; set; }


        // (Many Courses ↔ One Department)
        public Departments? Department { get; set; }


        // 🔁 العلاقة مع Session (One Course ↔ Many Sessions)
        public ICollection<Sessions>? Sessions { get; set; }
    }
}
