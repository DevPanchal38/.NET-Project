using System.ComponentModel.DataAnnotations;

namespace StudentInternshipSystem.Backend.DTOs
{
    /// <summary>
    /// Read/write DTO for a Company. Used for both list responses and create requests.
    /// </summary>
    public class CompanyDto
    {
        /// <summary>Database ID (0 when creating a new company).</summary>
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Location { get; set; } = string.Empty;

        /// <summary>Optional company website URL.</summary>
        public string? Website { get; set; }
    }

    /// <summary>
    /// Read DTO for an Internship. Includes the resolved CompanyName for display purposes.
    /// </summary>
    public class InternshipDto
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public int CompanyId { get; set; }

        /// <summary>Resolved company name — populated by the controller via a JOIN/Include.</summary>
        public string? CompanyName { get; set; }

        [Required]
        public string Duration { get; set; } = string.Empty;

        /// <summary>Monthly stipend in INR. Null means unpaid.</summary>
        public decimal? Stipend { get; set; }
    }

    /// <summary>
    /// Write-only DTO for creating a new Internship (does not expose Id or CompanyName).
    /// </summary>
    public class InternshipCreateDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Description { get; set; } = string.Empty;

        [Required]
        public int CompanyId { get; set; }

        [Required]
        public string Duration { get; set; } = string.Empty;

        /// <summary>Optional stipend. Leave null for unpaid internships.</summary>
        public decimal? Stipend { get; set; }
    }

    /// <summary>
    /// Read DTO for an Application. Includes resolved student and internship names for display.
    /// </summary>
    public class ApplicationDto
    {
        public int Id { get; set; }
        public int StudentId { get; set; }

        /// <summary>Resolved student name — populated from the Student navigation property.</summary>
        public string StudentName { get; set; } = string.Empty;

        public int InternshipId { get; set; }

        /// <summary>Resolved internship title — populated from the Internship navigation property.</summary>
        public string InternshipTitle { get; set; } = string.Empty;

        /// <summary>Resolved company name — populated from Internship.Company navigation property.</summary>
        public string CompanyName { get; set; } = string.Empty;

        /// <summary>Current status: "Pending", "Selected", or "Rejected".</summary>
        public string Status { get; set; } = string.Empty;

        public DateTime AppliedDate { get; set; }
    }

    /// <summary>
    /// Write-only DTO for submitting a new application.
    /// </summary>
    public class ApplicationCreateDto
    {
        [Required]
        public int InternshipId { get; set; }

        [Required]
        public int StudentId { get; set; }
    }

    /// <summary>
    /// Write-only DTO for updating an application's review status.
    /// Accepted values: "Pending", "Selected", "Rejected".
    /// </summary>
    public class ApplicationUpdateStatusDto
    {
        [Required]
        public string Status { get; set; } = string.Empty;
    }
}
