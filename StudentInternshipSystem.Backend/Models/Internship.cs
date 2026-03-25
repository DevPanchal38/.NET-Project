using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentInternshipSystem.Backend.Models
{
    /// <summary>
    /// Represents an internship posting created by a company.
    /// </summary>
    public class Internship
    {
        /// <summary>Primary key, auto-incremented by EF Core.</summary>
        [Key]
        public int Id { get; set; }

        /// <summary>Job title of the internship (e.g. "Frontend Developer Intern"). Required, max 200 chars.</summary>
        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        /// <summary>Full description of the role and responsibilities. Required.</summary>
        [Required]
        public string Description { get; set; } = string.Empty;

        /// <summary>Foreign key linking to the hosting Company.</summary>
        [Required]
        public int CompanyId { get; set; }

        /// <summary>Navigation property to the parent Company.</summary>
        [ForeignKey("CompanyId")]
        public Company? Company { get; set; }

        /// <summary>Length of the internship (e.g. "3 Months"). Required, max 50 chars.</summary>
        [Required]
        [MaxLength(50)]
        public string Duration { get; set; } = string.Empty;

        /// <summary>Monthly stipend in INR. Null means the internship is unpaid.</summary>
        public decimal? Stipend { get; set; }

        /// <summary>UTC timestamp when the internship posting was created. Defaults to now.</summary>
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

        // Navigation Property — all student applications for this internship
        public ICollection<Application> Applications { get; set; } = new List<Application>();
    }
}
