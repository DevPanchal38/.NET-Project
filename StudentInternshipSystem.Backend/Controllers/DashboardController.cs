using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;

namespace StudentInternshipSystem.Backend.Controllers
{
    /// <summary>
    /// REST API controller providing aggregated stats for the admin and student dashboards.
    /// Base route: /api/Dashboard
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(ApplicationDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// GET /api/Dashboard/admin
        /// Returns system-wide counts used by the admin overview page:
        /// total students, companies, internships, all applications, and pending applications.
        /// </summary>
        [HttpGet("admin")]
        public async Task<IActionResult> GetAdminDashboardStats()
        {
            var totalStudents = await _context.Users.CountAsync();
            var totalCompanies = await _context.Companies.CountAsync();
            var totalInternships = await _context.Internships.CountAsync();
            var totalApplications = await _context.Applications.CountAsync();
            var pendingApplications = await _context.Applications.CountAsync(a => a.Status == "Pending");

            return Ok(new
            {
                TotalStudents = totalStudents,
                TotalCompanies = totalCompanies,
                TotalInternships = totalInternships,
                TotalApplications = totalApplications,
                PendingApplications = pendingApplications
            });
        }

        /// <summary>
        /// GET /api/Dashboard/student?studentId={id}
        /// Returns per-student stats used by the student dashboard:
        /// how many internships the student applied to, how many were selected,
        /// how many are still pending, and the total available internships across the platform.
        /// </summary>
        [HttpGet("student")]
        public async Task<IActionResult> GetStudentDashboardStats([FromQuery] int studentId)
        {
            var appliedInternships = await _context.Applications.CountAsync(a => a.StudentId == studentId);
            var selectedInternships = await _context.Applications.CountAsync(a => a.StudentId == studentId && a.Status == "Selected");
            var pendingApplications = await _context.Applications.CountAsync(a => a.StudentId == studentId && a.Status == "Pending");
            var availableInternships = await _context.Internships.CountAsync();

            return Ok(new
            {
                AppliedInternships = appliedInternships,
                SelectedInternships = selectedInternships,
                PendingApplications = pendingApplications,
                TotalAvailableInternships = availableInternships
            });
        }
    }
}
