using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;
using StudentInternshipSystem.Backend.DTOs;
using StudentInternshipSystem.Backend.Models;

namespace StudentInternshipSystem.Backend.Controllers
{
    /// <summary>
    /// REST API controller for managing internship postings.
    /// Base route: /api/Internships
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class InternshipsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public InternshipsController(ApplicationDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// GET /api/Internships
        /// Returns all internship postings with the resolved company name included.
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<InternshipDto>>> GetInternships()
        {
            return await _context.Internships
                .Include(i => i.Company)  // eager-load Company to resolve the name
                .Select(i => new InternshipDto
                {
                    Id = i.Id,
                    Title = i.Title,
                    Description = i.Description,
                    CompanyId = i.CompanyId,
                    CompanyName = i.Company != null ? i.Company.Name : string.Empty,
                    Duration = i.Duration,
                    Stipend = i.Stipend
                })
                .ToListAsync();
        }

        /// <summary>
        /// GET /api/Internships/{id}
        /// Returns a single internship by ID with company name resolved.
        /// Returns 404 if not found.
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<InternshipDto>> GetInternship(int id)
        {
            var internship = await _context.Internships
                .Include(i => i.Company)
                .FirstOrDefaultAsync(i => i.Id == id);

            if (internship == null)
            {
                return NotFound();
            }

            return new InternshipDto
            {
                Id = internship.Id,
                Title = internship.Title,
                Description = internship.Description,
                CompanyId = internship.CompanyId,
                CompanyName = internship.Company != null ? internship.Company.Name : string.Empty,
                Duration = internship.Duration,
                Stipend = internship.Stipend
            };
        }

        /// <summary>
        /// POST /api/Internships
        /// Creates a new internship posting and returns 201 Created with the new ID.
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<InternshipDto>> PostInternship(InternshipCreateDto dto)
        {
            var internship = new Internship
            {
                Title = dto.Title,
                Description = dto.Description,
                CompanyId = dto.CompanyId,
                Duration = dto.Duration,
                Stipend = dto.Stipend
            };

            _context.Internships.Add(internship);
            await _context.SaveChangesAsync();

            // Return 201 with a Location header pointing to the new resource
            return CreatedAtAction(nameof(GetInternship), new { id = internship.Id }, new { Id = internship.Id });
        }

        /// <summary>
        /// DELETE /api/Internships/{id}
        /// Removes an internship posting. All associated applications are cascade-deleted.
        /// Returns 404 if not found, 204 on success.
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInternship(int id)
        {
            var internship = await _context.Internships.FindAsync(id);
            if (internship == null) return NotFound();

            _context.Internships.Remove(internship);
            await _context.SaveChangesAsync();
            return NoContent(); // 204 — deletion successful
        }
    }
}
