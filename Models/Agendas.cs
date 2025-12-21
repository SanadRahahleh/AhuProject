using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AHUProject.Models
{
    public class Agendas
    {
        [Key]
        public int ID { get; set; }

        [Required(ErrorMessage = "Agenda Name is Required")]
        public string AgendaName { get; set; }



        public DateTimeOffset CreatedDate { get; set; } = DateTime.Now;



        [Required(ErrorMessage = "Expected Content is Required")]
        public string ExpectedContent { get; set; }


        // (Many-to-One)
        public int? RecordID { get; set; }
        public Records? Record { get; set; }


        // (One-to-One)
        public int? SessionID { get; set; }
        public Sessions? Session { get; set; }
    }
}
