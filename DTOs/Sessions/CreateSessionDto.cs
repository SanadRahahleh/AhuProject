namespace AHUProject.DTOs.Sessions
{
    public class CreateSessionDto
    {
        public int EmployeeId {  get; set; }
        public int CourseId { get; set; }
        public DateTime ?StartDate {  get; set; }
        public DateTime ?EndDate { get; set; }
        public double DurationPerDay {  get; set; }

    }
}
