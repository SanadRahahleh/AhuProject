namespace AHUProject.DTOs.Session
{
    public class SessionListDto
    {
        public int Id { get; set; }
        public string TrainerName { get; set; }
        public string CourseName { get; set; } 
        public DateTime Date { get; set; }    
        public int MatchPercentage { get; set; } 
        public string Status { get; set; } 
    }
}
