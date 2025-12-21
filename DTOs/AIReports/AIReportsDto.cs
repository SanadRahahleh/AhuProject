using Microsoft.Extensions.Primitives;

namespace AHUProject.DTOs.AIReports
{
 
    public class AIReportsDto
    {
        public int Id { get; set; }
        public string SessionTitle { get; set; }
        public DateTimeOffset? SessionDate { get; set; }
        public string Summary { get; set; }
    }
}

        


