using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StudentInternshipSystem.Backend.Models
{
    /// <summary>
    /// Represents a student's application to a specific internship.
    /// </summary>
    public class Application
    {
        /// <summary>Primary key, auto-incremented by EF Core.</summary>
        [Key]
        public int Id { get; set; }

        /// <summary>Foreign key referencing the applicant (User).</summary>
        [Required]
        public int StudentId { get; set; }

        /// <summary>Navigation property to the applying student.</summary>
        [ForeignKey("StudentId")]
        public User? Student { get; set; }

        /// <summary>Foreign key referencing the internship being applied to.</summary>
        [Required]
        public int InternshipId { get; set; }

        /// <summary>Navigation property to the target internship.</summary>
        [ForeignKey("InternshipId")]
        public Internship? Internship { get; set; }

        /// <summary>
        /// Current review status. Valid values: "Pending", "Selected", "Rejected".
        /// Defaults to "Pending" when created.
        /// </summary>
        [Required]
        public string Status { get; set; } = "Pending"; // "Pending", "Selected", "Rejected"

        /// <summary>UTC timestamp of when the application was submitted. Defaults to now.</summary>
        public DateTime AppliedDate { get; set; } = DateTime.UtcNow;
    }
}
