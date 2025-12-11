using AHUProject.Models;
using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;



namespace AHUProject.Models
{
    public class Employees
    {
        [Key]
        public int ID { get; set; }

        [Required(ErrorMessage = "First name is required")]
        [StringLength(30, MinimumLength = 2, ErrorMessage = "First name must be between 2 and 30 characters")]
        public string FirstName { get; set; }



        [Required(ErrorMessage = "Last name is required")]
        [StringLength(30, MinimumLength = 2, ErrorMessage = "Last name must be between 2 and 30 characters")]
        public string LastName { get; set; }

        public bool IsAdmin { get; set; } = false;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "ادخل بريد الكتروني صحيح")]
        public string Email { get; set; }



        [Required(ErrorMessage = "Phone is required")]
        [RegularExpression(@"^07[7-9]\d{7}$", ErrorMessage = "رقم الهاتف يجب أن يبدأ بـ07 ثم 7 أو 8 أو 9 ويتكون من 10 أرقام")]
        public string Phone { get; set; }



        [Required(ErrorMessage = "Password is required")]
        [StringLength(255, MinimumLength = 8, ErrorMessage = "Password must be between 8 and 32 characters")]
        [RegularExpression(@"^(?=.*[A-Z])(?=.*\d).{8,}$", ErrorMessage = "كلمة المرور يجب أن تحتوي على حرف كبير ورقم على الأقل")]
        public string Password { get; set; }



        [NotMapped]
        [Compare("Password", ErrorMessage = "Passwords do not match")]
        public string ConfirmPassword { get; set; }





        // (Many-to-One)
        public int? DepartmentID { get; set; }
        public Departments? Department { get; set; }



        // (Recursive Relation)
        [JsonIgnore]
        public int? ManagerID { get; set; }
        [JsonIgnore]
        public Employees? Manager { get; set; }
        [JsonIgnore]
        public ICollection<Employees>? Subordinates { get; set; }



        //  (One Employee <-> Many Sessions)
        public ICollection<Sessions>? Sessions { get; set; }
    }
}