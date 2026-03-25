using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;
using StudentInternshipSystem.Backend.DTOs;
using StudentInternshipSystem.Backend.Models;

namespace StudentInternshipSystem.Backend.Controllers
{
    /// <summary>
    /// REST API controller for managing student internship applications.
    /// Base route: /api/Applications
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class ApplicationsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ApplicationsController(ApplicationDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// GET /api/Applications
        /// Returns all applications with student name, internship title, and company name resolved.
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ApplicationDto>>> GetApplications()
        {
            var applications = await _context.Applications
                .Include(a => a.Student)
                .Include(a => a.Internship)
                .ThenInclude(i => i!.Company)
                .Select(a => new ApplicationDto
                {
                    Id = a.Id,
                    StudentId = a.StudentId,
                    StudentName = a.Student != null ? a.Student.Name : string.Empty,
                    InternshipId = a.InternshipId,
                    InternshipTitle = a.Internship != null ? a.Internship.Title : string.Empty,
                    CompanyName = a.Internship != null && a.Internship.Company != null ? a.Internship.Company.Name : string.Empty,
                    Status = a.Status,
                    AppliedDate = a.AppliedDate
                })
                .ToListAsync();

            return Ok(applications);
        }

        /// <summary>
        /// GET /api/Applications/{id}
        /// Returns a single application by ID, with related names resolved.
        /// Returns 404 if not found.
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<ApplicationDto>> GetApplication(int id)
        {
            var application = await _context.Applications
                .Include(a => a.Student)
                .Include(a => a.Internship)
                .ThenInclude(i => i!.Company)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (application == null) return NotFound();

            return new ApplicationDto
            {
                Id = application.Id,
                StudentId = application.StudentId,
                StudentName = application.Student != null ? application.Student.Name : string.Empty,
                InternshipId = application.InternshipId,
                InternshipTitle = application.Internship != null ? application.Internship.Title : string.Empty,
                CompanyName = application.Internship != null && application.Internship.Company != null ? application.Internship.Company.Name : string.Empty,
                Status = application.Status,
                AppliedDate = application.AppliedDate
            };
        }

        /// <summary>
        /// POST /api/Applications
        /// Creates a new application. Returns 400 if the internship doesn't exist
        /// or if the student has already applied to it. New applications default to "Pending".
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<ApplicationDto>> PostApplication(ApplicationCreateDto dto)
        {
            // Validate that the target internship exists
            var internshipExists = await _context.Internships.AnyAsync(i => i.Id == dto.InternshipId);
            if (!internshipExists) return BadRequest("Internship not found");

            // Prevent duplicate applications from the same student to the same internship
            var alreadyApplied = await _context.Applications.AnyAsync(a => a.StudentId == dto.StudentId && a.InternshipId == dto.InternshipId);
            if (alreadyApplied) return BadRequest("Already applied to this internship");

            var application = new Application
            {
                StudentId = dto.StudentId,
                InternshipId = dto.InternshipId,
                Status = "Pending"
            };

            _context.Applications.Add(application);
            await _context.SaveChangesAsync();

            // Return 201 Created with the Location header pointing to the new resource
            return CreatedAtAction(nameof(GetApplication), new { id = application.Id }, new { Id = application.Id });
        }

        /// <summary>
        /// PUT /api/Applications/{id}/status
        /// Updates the review status of an existing application.
        /// Accepted values: "Pending", "Selected", "Rejected".
        /// Returns 400 for invalid status, 404 if application not found.
        /// </summary>
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, ApplicationUpdateStatusDto dto)
        {
            // Validate the incoming status value against the allowed set
            if (dto.Status != "Pending" && dto.Status != "Selected" && dto.Status != "Rejected")
            {
                return BadRequest("Invalid status. Must be Pending, Selected, or Rejected.");
            }

            var application = await _context.Applications.FindAsync(id);
            if (application == null) return NotFound();

            application.Status = dto.Status;
            await _context.SaveChangesAsync();

            return NoContent(); // 204 — update successful, no body needed
        }
    }
}
