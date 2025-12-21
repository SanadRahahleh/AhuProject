namespace AHUProject.DTOs.Sessions
{
    public class CreateSessionDto
    {
        public int EmployeeId {  get; set; }
        public int CourseId { get; set; }
        public DateTimeOffset ?StartDate {  get; set; }
        public DateTimeOffset ?EndDate { get; set; }
        public double DurationPerDay {  get; set; }

    }
}
