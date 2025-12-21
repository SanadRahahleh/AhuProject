using System.Security.Cryptography.X509Certificates;

namespace AHUProject.DTOs.AI
{
    public class UploadDataAI
    {
        public DateTimeOffset StartTime {  get; set; }
        public DateTimeOffset EndTime { get; set; }
        public IFormFile Audio {  get; set; }
        public int SessionID {  get; set; }
        public int TrainerId { get; set; }
        public string Agenda {  get; set; }
    }
}
