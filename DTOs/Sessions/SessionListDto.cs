namespace AHUProject.DTOs.Sessions
{
    public class SessionListDto
    {
        public int Id { get; set; }
        public string Trainer { get; set; }
        public string Course { get; set; } 
        public DateTime ?StartDate { get; set; }
        public DateTime ?EndDate { get; set; }
        public double DurationPerDay { get; set; }
    }
}
