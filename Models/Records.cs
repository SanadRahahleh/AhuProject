using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace AHUProject.Models 
{
    public class Records
    {
        [Key]
        public int ID { get; set; }
        
        [Required(ErrorMessage = "Record Data is Required")]
        public string Data { get; set; }
        public DateTime CreatedAt { get; set; }= DateTime.Now;
        public int? SessionID { get; set; }
        public Sessions? Session { get; set; } //(One Record ↔ Many Agendas)
                                               
        public ICollection<Agendas>? Agendas { get; set; } } }