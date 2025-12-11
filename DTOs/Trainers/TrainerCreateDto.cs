using System.ComponentModel.DataAnnotations;

namespace AHUProject.DTOs.Trainer
{
    public class TrainerCreateDto
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "ادخل بريد الكتروني صحيح")]
        public string Email { get; set; }
        [Required(ErrorMessage = "Phone is required")]
        [RegularExpression(@"^07[7-9]\d{7}$", ErrorMessage = "رقم الهاتف يجب أن يبدأ بـ07 ثم 7 أو 8 أو 9 ويتكون من 10 أرقام")]
        public string Phone { get; set; }

        public int DepartmentId { get; set; }
    }
}
