using System.ComponentModel.DataAnnotations;

namespace StudentInternshipSystem.Backend.Models
{
    /// <summary>
    /// Represents a student (user) in the internship system.
    /// </summary>
    public class User
    {
        /// <summary>Primary key, auto-incremented by EF Core.</summary>
        [Key]
        public int Id { get; set; }

        /// <summary>Full name of the student. Required, max 100 characters.</summary>
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        /// <summary>Academic department the student belongs to (e.g. Computer Science).</summary>
        public string? Department { get; set; }

        /// <summary>Comma-separated list of the student's technical skills.</summary>
        public string? Skills { get; set; }
    }
}
