using System.ComponentModel.DataAnnotations;

namespace AHUProject.DTOs.Login
{
    public class LoginRequestDto
    {
        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "ادخل بريد الكتروني صحيح")]
        public string Email { get; set; }
        [Required(ErrorMessage = "Password is required")]
        [StringLength(255, MinimumLength = 8, ErrorMessage = "Password must be between 8 and 32 characters")]
        [RegularExpression(@"^(?=.*[A-Z])(?=.*\d).{8,}$", ErrorMessage = "كلمة المرور يجب أن تحتوي على حرف كبير ورقم على الأقل")]
        public string Password { get; set; }
    }
}
