using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;

namespace StudentInternshipSystem.Backend.Controllers
{
    /// <summary>
    /// REST API controller for reading student (user) records.
    /// Base route: /api/Users
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public UsersController(ApplicationDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// GET /api/Users
        /// Returns all students as a lightweight list (Id, Name, Department, Skills).
        /// Used by the frontend dropdowns that let users select which student they are acting as.
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _context.Users
                .Select(u => new { u.Id, u.Name, u.Department, u.Skills })
                .ToListAsync();
            return Ok(users);
        }
    }
}
