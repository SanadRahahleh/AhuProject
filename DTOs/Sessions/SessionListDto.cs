namespace AHUProject.DTOs.Sessions
{
    public class SessionListDto
    {
        public int Id { get; set; }
        public string Trainer { get; set; }
        public string Course { get; set; } 
        public DateTimeOffset ?StartDate { get; set; }
        public DateTimeOffset? EndDate { get; set; }
        public double DurationPerDay { get; set; }
    }
}
