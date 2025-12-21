namespace AHUProject.DTOs.Audio
{
    public class UploadTrainerAudioDto
    {
        public int TrainerId { get; set; }  //(TrainerId=EmplyeeId)
        public DateTimeOffset StartDate { get; set; }
        public DateTimeOffset EndDate { get; set; }
        public IFormFile Audio { get; set; } = null; //File Audio
    }
}
