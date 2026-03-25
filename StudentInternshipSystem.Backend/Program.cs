using Microsoft.EntityFrameworkCore;
using StudentInternshipSystem.Backend.Data;

// ─── Service Registration ────────────────────────────────────────────────────

var builder = WebApplication.CreateBuilder(args);

// Register EF Core with SQLite using the connection string from appsettings.json
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Register API controllers
builder.Services.AddControllers();

// Allow all origins/methods/headers (development-only CORS policy)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", b => b.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

// Enable Swagger/OpenAPI docs (accessible at /swagger in Development)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ─── App Build & Seed ────────────────────────────────────────────────────────

var app = builder.Build();

// Seed the database with initial data if the Users table is empty
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    context.Database.EnsureCreated(); // Create schema if it doesn't exist yet

    if (!context.Users.Any())
    {
        // 20 Students
        var s1  = new StudentInternshipSystem.Backend.Models.User { Name = "John Doe",         Department = "Computer Science",        Skills = "C#, Angular, SQL" };
        var s2  = new StudentInternshipSystem.Backend.Models.User { Name = "Jane Smith",        Department = "Information Technology",  Skills = "Java, React, MongoDB" };
        var s3  = new StudentInternshipSystem.Backend.Models.User { Name = "Aryan Mehta",       Department = "Electronics",             Skills = "Python, Machine Learning" };
        var s4  = new StudentInternshipSystem.Backend.Models.User { Name = "Priya Sharma",      Department = "Computer Science",        Skills = "Flutter, Dart, Firebase" };
        var s5  = new StudentInternshipSystem.Backend.Models.User { Name = "Rahul Verma",       Department = "Data Science",            Skills = "Python, R, Tableau" };
        var s6  = new StudentInternshipSystem.Backend.Models.User { Name = "Neha Kapoor",       Department = "Computer Science",        Skills = "JavaScript, Node.js, Vue" };
        var s7  = new StudentInternshipSystem.Backend.Models.User { Name = "Rohan Gupta",       Department = "Information Technology",  Skills = "AWS, Docker, Kubernetes" };
        var s8  = new StudentInternshipSystem.Backend.Models.User { Name = "Sneha Patil",       Department = "Data Science",            Skills = "TensorFlow, Keras, NumPy" };
        var s9  = new StudentInternshipSystem.Backend.Models.User { Name = "Vikram Singh",      Department = "Computer Science",        Skills = "Go, Rust, Microservices" };
        var s10 = new StudentInternshipSystem.Backend.Models.User { Name = "Divya Nair",        Department = "Electronics",             Skills = "Embedded C, IoT, RTOS" };
        var s11 = new StudentInternshipSystem.Backend.Models.User { Name = "Aditya Kumar",      Department = "Computer Science",        Skills = "React Native, TypeScript" };
        var s12 = new StudentInternshipSystem.Backend.Models.User { Name = "Pooja Reddy",       Department = "Information Technology",  Skills = "Figma, Adobe XD, CSS" };
        var s13 = new StudentInternshipSystem.Backend.Models.User { Name = "Manish Tiwari",     Department = "Data Science",            Skills = "Spark, Hadoop, Hive" };
        var s14 = new StudentInternshipSystem.Backend.Models.User { Name = "Ananya Joshi",      Department = "Computer Science",        Skills = "Spring Boot, Hibernate, MySQL" };
        var s15 = new StudentInternshipSystem.Backend.Models.User { Name = "Karan Malhotra",    Department = "Electronics",             Skills = "VLSI, Verilog, FPGA" };
        var s16 = new StudentInternshipSystem.Backend.Models.User { Name = "Ritika Bansal",     Department = "Computer Science",        Skills = "Django, Flask, PostgreSQL" };
        var s17 = new StudentInternshipSystem.Backend.Models.User { Name = "Suresh Pillai",     Department = "Information Technology",  Skills = "Salesforce, SAP, ERP" };
        var s18 = new StudentInternshipSystem.Backend.Models.User { Name = "Meera Iyer",        Department = "Data Science",            Skills = "Power BI, Excel, SQL" };
        var s19 = new StudentInternshipSystem.Backend.Models.User { Name = "Deepak Yadav",      Department = "Computer Science",        Skills = "Unity, C#, Game Design" };
        var s20 = new StudentInternshipSystem.Backend.Models.User { Name = "Kavya Menon",       Department = "Information Technology",  Skills = "Cybersecurity, Networking, Linux" };
        context.Users.AddRange(s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14,s15,s16,s17,s18,s19,s20);
        context.SaveChanges();

        // 20 Companies
        var c1  = new StudentInternshipSystem.Backend.Models.Company { Name = "TechNova Solutions",    Location = "Bangalore",  Website = "https://technova.example.com" };
        var c2  = new StudentInternshipSystem.Backend.Models.Company { Name = "Global Innovations",    Location = "Pune",       Website = "https://globalinnovations.example.com" };
        var c3  = new StudentInternshipSystem.Backend.Models.Company { Name = "DataMinds AI",          Location = "Hyderabad",  Website = "https://dataminds.example.com" };
        var c4  = new StudentInternshipSystem.Backend.Models.Company { Name = "CloudSprint Inc",       Location = "Mumbai",     Website = "https://cloudsprint.example.com" };
        var c5  = new StudentInternshipSystem.Backend.Models.Company { Name = "PixelCraft Studios",    Location = "Chennai",    Website = "https://pixelcraft.example.com" };
        var c6  = new StudentInternshipSystem.Backend.Models.Company { Name = "InnoSoft Systems",      Location = "Delhi",      Website = "https://innosoft.example.com" };
        var c7  = new StudentInternshipSystem.Backend.Models.Company { Name = "ByteForge Labs",        Location = "Kolkata",    Website = "https://byteforge.example.com" };
        var c8  = new StudentInternshipSystem.Backend.Models.Company { Name = "NexGen Technologies",   Location = "Ahmedabad",  Website = "https://nexgen.example.com" };
        var c9  = new StudentInternshipSystem.Backend.Models.Company { Name = "SparkMinds Corp",       Location = "Jaipur",     Website = "https://sparkminds.example.com" };
        var c10 = new StudentInternshipSystem.Backend.Models.Company { Name = "CodeVault Pvt Ltd",     Location = "Noida",      Website = "https://codevault.example.com" };
        var c11 = new StudentInternshipSystem.Backend.Models.Company { Name = "SkyNet Analytics",      Location = "Bangalore",  Website = "https://skynet.example.com" };
        var c12 = new StudentInternshipSystem.Backend.Models.Company { Name = "FutureTech India",      Location = "Mumbai",     Website = "https://futuretech.example.com" };
        var c13 = new StudentInternshipSystem.Backend.Models.Company { Name = "QuantumLeap AI",        Location = "Hyderabad",  Website = "https://quantumleap.example.com" };
        var c14 = new StudentInternshipSystem.Backend.Models.Company { Name = "EagleEye Security",     Location = "Pune",       Website = "https://eagleeye.example.com" };
        var c15 = new StudentInternshipSystem.Backend.Models.Company { Name = "GreenCode Solutions",   Location = "Chennai",    Website = "https://greencode.example.com" };
        var c16 = new StudentInternshipSystem.Backend.Models.Company { Name = "Orbitz Digital",        Location = "Delhi",      Website = "https://orbitz.example.com" };
        var c17 = new StudentInternshipSystem.Backend.Models.Company { Name = "Zenith Robotics",       Location = "Kolkata",    Website = "https://zenith.example.com" };
        var c18 = new StudentInternshipSystem.Backend.Models.Company { Name = "RapidScale Tech",       Location = "Gurgaon",    Website = "https://rapidscale.example.com" };
        var c19 = new StudentInternshipSystem.Backend.Models.Company { Name = "BlueSky Ventures",      Location = "Indore",     Website = "https://bluesky.example.com" };
        var c20 = new StudentInternshipSystem.Backend.Models.Company { Name = "IronGrid Software",     Location = "Chandigarh", Website = "https://irongrid.example.com" };
        context.Companies.AddRange(c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12,c13,c14,c15,c16,c17,c18,c19,c20);
        context.SaveChanges();

        // 20 Internships — spread across multiple companies with varying durations/stipends
        var i1  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Frontend Developer Intern",       Description = "Build responsive UIs using Angular and TypeScript.",                  CompanyId = c1.Id,  Duration = "3 Months", Stipend = 15000 };
        var i2  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Backend Developer Intern",        Description = "Design and build scalable REST APIs with .NET Core.",                 CompanyId = c1.Id,  Duration = "6 Months", Stipend = 20000 };
        var i3  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Data Analyst Intern",             Description = "Analyze datasets and create business insight reports.",                CompanyId = c2.Id,  Duration = "3 Months", Stipend = 10000 };
        var i4  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Machine Learning Intern",         Description = "Train and evaluate ML models for real-world datasets.",               CompanyId = c3.Id,  Duration = "6 Months", Stipend = 25000 };
        var i5  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Cloud DevOps Intern",             Description = "Manage CI/CD pipelines and cloud infrastructure on AWS.",             CompanyId = c4.Id,  Duration = "4 Months", Stipend = 18000 };
        var i6  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Mobile App Developer Intern",     Description = "Develop cross-platform mobile apps using Flutter and Dart.",          CompanyId = c4.Id,  Duration = "3 Months", Stipend = 12000 };
        var i7  = new StudentInternshipSystem.Backend.Models.Internship { Title = "UI/UX Design Intern",             Description = "Create wireframes, prototypes and user experience flows.",            CompanyId = c5.Id,  Duration = "2 Months", Stipend = 8000  };
        var i8  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Full Stack Developer Intern",     Description = "Work on both frontend and backend features end-to-end.",             CompanyId = c2.Id,  Duration = "6 Months", Stipend = 22000 };
        var i9  = new StudentInternshipSystem.Backend.Models.Internship { Title = "Data Science Intern",             Description = "Apply statistical methods and Python for data exploration.",          CompanyId = c3.Id,  Duration = "4 Months", Stipend = 16000 };
        var i10 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Cybersecurity Intern",            Description = "Assist in penetration testing and vulnerability assessments.",        CompanyId = c14.Id, Duration = "3 Months", Stipend = 14000 };
        var i11 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Android Developer Intern",        Description = "Build native Android applications using Kotlin and Jetpack.",         CompanyId = c6.Id,  Duration = "4 Months", Stipend = 13000 };
        var i12 = new StudentInternshipSystem.Backend.Models.Internship { Title = "IoT Engineer Intern",             Description = "Design and implement IoT solutions using Raspberry Pi and sensors.",  CompanyId = c17.Id, Duration = "3 Months", Stipend = 11000 };
        var i13 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Business Intelligence Intern",    Description = "Build dashboards and reports using Power BI and SQL.",                CompanyId = c11.Id, Duration = "3 Months", Stipend = 12000 };
        var i14 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Game Developer Intern",           Description = "Develop 2D/3D games using Unity engine and C# scripting.",           CompanyId = c5.Id,  Duration = "4 Months", Stipend = 10000 };
        var i15 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Embedded Systems Intern",         Description = "Program microcontrollers and work on firmware development.",          CompanyId = c17.Id, Duration = "3 Months", Stipend = 9000  };
        var i16 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Network Security Intern",         Description = "Monitor network traffic and identify security vulnerabilities.",       CompanyId = c14.Id, Duration = "4 Months", Stipend = 17000 };
        var i17 = new StudentInternshipSystem.Backend.Models.Internship { Title = "AIAI",              Description = "Assist research team in NLP and computer vision projects.",           CompanyId = c13.Id, Duration = "6 Months", Stipend = 28000 };
        // var i18 = new StudentInternshipSystem.Backend.Models.Internship { Title = "ERP Consultant Intern",           Description = "Support SAP/ERP implementation and client configuration.",            CompanyId = c8.Id,  Duration = "3 Months", Stipend = 10000 };
        var i19 = new StudentInternshipSystem.Backend.Models.Internship { Title = "React Developer Intern",          Description = "Build modern web applications using React and Redux.",                CompanyId = c10.Id, Duration = "3 Months", Stipend = 14000 };
        var i20 = new StudentInternshipSystem.Backend.Models.Internship { Title = "Big Data Engineering Intern",     Description = "Work with Hadoop, Spark, and Hive for large-scale data processing.",  CompanyId = c11.Id, Duration = "5 Months", Stipend = 20000 };
        context.Internships.AddRange(i1,i2,i3,i4,i5,i6,i7,i8,i9,i10,i11,i12,i13,i14,i15,i16,i17,i19,i20);
        context.SaveChanges();

        // 20 Applications — seed with a mix of Pending, Selected, and Rejected statuses
        context.Applications.AddRange(
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s1.Id,  InternshipId = i1.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-14) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s1.Id,  InternshipId = i2.Id,  Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-3)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s2.Id,  InternshipId = i3.Id,  Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-2)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s2.Id,  InternshipId = i8.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-8)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s3.Id,  InternshipId = i4.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-12) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s3.Id,  InternshipId = i17.Id, Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-4)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s4.Id,  InternshipId = i6.Id,  Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-1)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s4.Id,  InternshipId = i7.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-6)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s5.Id,  InternshipId = i9.Id,  Status = "Rejected", AppliedDate = DateTime.UtcNow.AddDays(-9)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s5.Id,  InternshipId = i20.Id, Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-5)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s6.Id,  InternshipId = i19.Id, Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-10) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s7.Id,  InternshipId = i5.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-7)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s8.Id,  InternshipId = i4.Id,  Status = "Rejected", AppliedDate = DateTime.UtcNow.AddDays(-11) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s9.Id,  InternshipId = i2.Id,  Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-2)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s10.Id, InternshipId = i12.Id, Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-15) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s11.Id, InternshipId = i11.Id, Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-3)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s12.Id, InternshipId = i7.Id,  Status = "Selected", AppliedDate = DateTime.UtcNow.AddDays(-6)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s13.Id, InternshipId = i13.Id, Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-4)  },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s14.Id, InternshipId = i8.Id,  Status = "Rejected", AppliedDate = DateTime.UtcNow.AddDays(-13) },
            new StudentInternshipSystem.Backend.Models.Application { StudentId = s15.Id, InternshipId = i15.Id, Status = "Pending",  AppliedDate = DateTime.UtcNow.AddDays(-1)  }
        );
        context.SaveChanges();
    }
}

// ─── Middleware Pipeline ─────────────────────────────────────────────────────

if (app.Environment.IsDevelopment())
{
    // Swagger UI available at /swagger during development
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAll"); // Apply the permissive CORS policy registered above
app.MapControllers();
app.Run();
