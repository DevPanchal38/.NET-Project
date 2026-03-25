using System.ComponentModel.DataAnnotations;

namespace StudentInternshipSystem.Backend.Models
{
    /// <summary>
    /// Represents a partner company that offers internship positions.
    /// </summary>
    public class Company
    {
        /// <summary>Primary key, auto-incremented by EF Core.</summary>
        [Key]
        public int Id { get; set; }

        /// <summary>Official name of the company. Required, max 150 characters.</summary>
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        /// <summary>City/region where the company is based. Required, max 250 characters.</summary>
        [Required]
        [MaxLength(250)]
        public string Location { get; set; } = string.Empty;

        /// <summary>Optional URL of the company's website.</summary>
        public string? Website { get; set; }

        // Navigation Property — all internships posted by this company
        public ICollection<Internship> Internships { get; set; } = new List<Internship>();
    }
}
