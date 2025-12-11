namespace AHUProject.DTOs.Audio
{
    public class UploadTrainerAudioDto
    {
        public int TrainerId { get; set; }  //(TrainerId=EmplyeeId)
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public IFormFile Audio { get; set; } = null; //File Audio
    }
}
