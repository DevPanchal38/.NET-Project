using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Models;

namespace StudentInternshipSystem.Backend.Data
{
    /// <summary>
    /// EF Core database context for the Student Internship System.
    /// Registers all entity sets and configures relationships via Fluent API.
    /// </summary>
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        /// <summary>Table of student users.</summary>
        public DbSet<User> Users { get; set; }

        /// <summary>Table of partner companies.</summary>
        public DbSet<Company> Companies { get; set; }

        /// <summary>Table of internship postings.</summary>
        public DbSet<Internship> Internships { get; set; }

        /// <summary>Table of student applications.</summary>
        public DbSet<Application> Applications { get; set; }

        /// <summary>
        /// Configures entity relationships using the Fluent API.
        /// </summary>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Application → Student: many applications can belong to one student.
            // DeleteBehavior.Restrict prevents cascade-deleting applications when a student is deleted.
            modelBuilder.Entity<Application>()
                .HasOne(a => a.Student)
                .WithMany()
                .HasForeignKey(a => a.StudentId)
                .OnDelete(DeleteBehavior.Restrict);

            // Application → Internship: cascade delete — removing an internship removes all its applications.
            modelBuilder.Entity<Application>()
                .HasOne(a => a.Internship)
                .WithMany(i => i.Applications)
                .HasForeignKey(a => a.InternshipId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
