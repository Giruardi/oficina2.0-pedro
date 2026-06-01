 using Microsoft.EntityFrameworkCore;
using OficinaApi.Models;

namespace OficinaApi
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Representa a tabela de veículos do MySQL no nosso código
        public DbSet<Veiculo> Veiculos { get; set; }
    }
}