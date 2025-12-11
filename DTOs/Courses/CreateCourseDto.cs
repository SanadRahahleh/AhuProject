namespace AHUProject.DTOs.Courses
{
    public class CreateCourseDto
    {
        public int Id { get; set; }
        public string Name{ get; set; }
        public string Level {  get; set; }
        public int Duration {  get; set; }
        public int DepartmentId { get; set; } 


    }
}
