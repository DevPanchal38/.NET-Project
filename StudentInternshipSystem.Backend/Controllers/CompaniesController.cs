using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;
using StudentInternshipSystem.Backend.DTOs;
using StudentInternshipSystem.Backend.Models;

namespace StudentInternshipSystem.Backend.Controllers
{
    /// <summary>
    /// REST API controller for managing partner companies.
    /// Base route: /api/Companies
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class CompaniesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CompaniesController(ApplicationDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// GET /api/Companies
        /// Returns all companies as a flat list of CompanyDto (no internships included).
        /// </summary>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CompanyDto>>> GetCompanies()
        {
            return await _context.Companies
                .Select(c => new CompanyDto
                {
                    Id = c.Id,
                    Name = c.Name,
                    Location = c.Location,
                    Website = c.Website
                })
                .ToListAsync();
        }

        /// <summary>
        /// GET /api/Companies/{id}
        /// Returns a single company by ID.
        /// Returns 404 if not found.
        /// </summary>
        [HttpGet("{id}")]
        public async Task<ActionResult<CompanyDto>> GetCompany(int id)
        {
            var company = await _context.Companies.FindAsync(id);

            if (company == null)
            {
                return NotFound();
            }

            return new CompanyDto
            {
                Id = company.Id,
                Name = company.Name,
                Location = company.Location,
                Website = company.Website
            };
        }

        /// <summary>
        /// POST /api/Companies
        /// Creates a new company and returns 201 Created with the new resource.
        /// </summary>
        [HttpPost]
        public async Task<ActionResult<CompanyDto>> PostCompany(CompanyDto companyDto)
        {
            var company = new Company
            {
                Name = companyDto.Name,
                Location = companyDto.Location,
                Website = companyDto.Website
            };

            _context.Companies.Add(company);
            await _context.SaveChangesAsync();

            // Return 201 with the Location header and the newly created DTO
            return CreatedAtAction(nameof(GetCompany), new { id = company.Id }, new CompanyDto
            {
                Id = company.Id,
                Name = company.Name,
                Location = company.Location,
                Website = company.Website
            });
        }

        /// <summary>
        /// PUT /api/Companies/{id}
        /// Updates an existing company's details.
        /// Returns 404 if not found, 204 on success.
        /// </summary>
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCompany(int id, CompanyDto companyDto)
        {
            var company = await _context.Companies.FindAsync(id);
            if (company == null) return NotFound();

            // Apply the updated field values
            company.Name = companyDto.Name;
            company.Location = companyDto.Location;
            company.Website = companyDto.Website;

            await _context.SaveChangesAsync();
            return NoContent(); // 204 — update successful
        }

        /// <summary>
        /// DELETE /api/Companies/{id}
        /// Removes a company from the database.
        /// Returns 404 if not found, 204 on success.
        /// </summary>
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCompany(int id)
        {
            var company = await _context.Companies.FindAsync(id);
            if (company == null) return NotFound();

            _context.Companies.Remove(company);
            await _context.SaveChangesAsync();
            return NoContent(); // 204 — deletion successful
        }
    }
}
