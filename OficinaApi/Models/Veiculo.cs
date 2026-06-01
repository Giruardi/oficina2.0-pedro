using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace OficinaApi.Models
{
    [Table("veiculos")]
    public class Veiculo
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Required]
        [Column("nomeCliente")]
        public string NomeCliente { get; set; } = string.Empty;

        [Required]
        [Column("telefone")]
        public string Telefone { get; set; } = string.Empty;

        [Required]
        [Column("nomeCarro")]
        public string NomeCarro { get; set; } = string.Empty;

        [Required]
        [Column("placa")]
        public string Placa { get; set; } = string.Empty;

        [Required]
        [Column("servico")]
        public string Servico { get; set; } = string.Empty;

        [Required]
        [Column("preco")]
        public decimal Preco { get; set; }
    }
}