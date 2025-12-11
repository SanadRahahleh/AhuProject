using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AHUProject.Models
{
    public class PerformanceReports
    {
        [Key]
        public int ID { get; set; }



        [Required(ErrorMessage = "Final Data is Required")]
        public string FinalData { get; set; }


        // (One-to-One) 
        public int? SessionID { get; set; }
        public Sessions? Session { get; set; }



        [Range(0, 100, ErrorMessage = "Match Percentage Must Be Between 0 and 100")]
        public double MatchPercentage { get; set; }



        [StringLength(500, ErrorMessage = "Missing Topics Text too Long")]
        public string? MissingTopics { get; set; }

        [StringLength(20, ErrorMessage = "AI Feedback Text too Long")]
        public string? AIFeedback { get; set; }
    }
}
