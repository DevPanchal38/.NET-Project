import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { StudentService } from '../services/student.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-applications',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-logo">
          <span class="logo-icon">🎓</span>
          <span class="logo-text">Student Portal</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/student" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}"><span>🏠</span> Dashboard</a>
          <a routerLink="/student/internships" routerLinkActive="active"><span>🔍</span> Browse</a>
          <a routerLink="/student/applications" routerLinkActive="active"><span>📋</span> My Applications</a>
        </nav>
        <div class="sidebar-bottom">
          <a routerLink="/admin" class="switch-link"><span>🚀</span> Admin Panel</a>
        </div>
      </aside>

      <main class="main">
        <div class="topbar">
          <div>
            <h1 class="page-title">My Applications</h1>
            <p class="page-sub">Track the status of your internship applications</p>
          </div>
          <div class="topbar-right">
            <div class="student-selector" *ngIf="students.length > 0">
              <span class="selector-label">Viewing as:</span>
              <select class="selector-select" (change)="onStudentChange($event)">
                <option *ngFor="let s of students" [value]="s.id" [selected]="s.id === studentService.selectedStudentId">{{ s.name }}</option>
              </select>
            </div>
            <div class="topbar-badge">{{ filteredApplications.length }} Total</div>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h2>Application History</h2>
          </div>
          <table class="table">
            <thead>
              <tr><th>#</th><th>Internship</th><th>Company</th><th>Applied On</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of filteredApplications; let i = index">
                <td class="idx">{{ i + 1 }}</td>
                <td class="title-col">{{ a.internshipTitle }}</td>
                <td><span class="company-tag">{{ a.companyName }}</span></td>
                <td class="date-col">{{ a.appliedDate | date:'dd MMM yyyy' }}</td>
                <td><span class="badge" [ngClass]="a.status.toLowerCase()">{{ a.status }}</span></td>
              </tr>
              <tr *ngIf="filteredApplications.length === 0">
                <td colspan="5" class="empty">
                  No applications yet. <a routerLink="/student/internships" class="link">Browse internships →</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  `,
  styles: [`
    * { box-sizing: border-box; }
    .layout { display: flex; min-height: 100vh; background: #f1f5f9; }

    .sidebar { width: 240px; background: #0f172a; color: white; display: flex; flex-direction: column; padding: 1.5rem 1rem; flex-shrink: 0; position: sticky; top: 0; height: 100vh; }
    .sidebar-logo { display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0.75rem; margin-bottom: 2rem; font-size: 1.1rem; font-weight: 800; }
    .logo-icon { font-size: 1.4rem; }
    .sidebar-nav { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; }
    .sidebar-nav a { display: flex; align-items: center; gap: 0.75rem; padding: 0.7rem 0.75rem; border-radius: 8px; color: #94a3b8; font-weight: 500; font-size: 0.9rem; text-decoration: none; transition: all 0.15s; }
    .sidebar-nav a span { font-size: 1rem; }
    .sidebar-nav a:hover { background: rgba(255,255,255,0.06); color: #e2e8f0; }
    .sidebar-nav a.active { background: #6366f1; color: white; }
    .sidebar-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 1rem; }
    .switch-link { display: flex; align-items: center; gap: 0.75rem; padding: 0.7rem 0.75rem; border-radius: 8px; color: #94a3b8; font-size: 0.9rem; text-decoration: none; transition: all 0.15s; }
    .switch-link:hover { color: #e2e8f0; background: rgba(255,255,255,0.06); }

    .main { flex: 1; padding: 2rem; overflow-y: auto; }
    .topbar { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.75rem; flex-wrap: wrap; gap: 1rem; }
    .page-title { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0 0 0.25rem; }
    .page-sub { color: #64748b; font-size: 0.9rem; margin: 0; }
    .topbar-right { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
    .topbar-badge { background: #e0e7ff; color: #4338ca; font-weight: 700; font-size: 0.85rem; padding: 0.35rem 0.9rem; border-radius: 100px; }
    .student-selector { display: flex; align-items: center; gap: 0.6rem; background: white; padding: 0.5rem 0.75rem 0.5rem 1rem; border-radius: 10px; border: 1.5px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .selector-label { font-size: 0.82rem; font-weight: 600; color: #64748b; white-space: nowrap; }
    .selector-select { border: none; outline: none; font-size: 0.9rem; font-weight: 600; color: #0f172a; background: transparent; cursor: pointer; }

    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); overflow: hidden; }
    .card-head { padding: 1.25rem 1.5rem; border-bottom: 1px solid #f1f5f9; }
    .card-head h2 { margin: 0; font-size: 1rem; font-weight: 700; color: #0f172a; }

    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 0.75rem 1rem; text-align: left; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
    .table td { padding: 1rem; border-bottom: 1px solid #f8fafc; font-size: 0.875rem; color: #334155; vertical-align: middle; }
    .table tbody tr:last-child td { border-bottom: none; }
    .table tbody tr:hover td { background: #fafafa; }
    .idx { color: #94a3b8; font-size: 0.8rem; width: 36px; }
    .title-col { font-weight: 600; color: #0f172a; max-width: 200px; }
    .date-col { white-space: nowrap; color: #64748b; font-size: 0.82rem; }

    .student-cell { display: flex; align-items: center; gap: 0.6rem; }
    .avatar { width: 30px; height: 30px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #818cf8); color: white; font-weight: 700; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .company-tag { background: #eff6ff; color: #1d4ed8; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; white-space: nowrap; }

    .badge { padding: 0.3rem 0.7rem; border-radius: 100px; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; }
    .badge.pending  { background: #fef3c7; color: #92400e; }
    .badge.selected { background: #dcfce7; color: #166534; }
    .badge.rejected { background: #fee2e2; color: #991b1b; }

    .empty { text-align: center; padding: 3rem; color: #94a3b8; font-style: italic; }
    .link { color: #6366f1; font-weight: 600; text-decoration: none; }
    .link:hover { text-decoration: underline; }
  `]
})
/**
 * Student applications component.
 * Shows the application history for the currently selected student,
 * including each application's status (Pending / Selected / Rejected).
 */
export class StudentApplicationsComponent implements OnInit {
  /** All applications fetched from the API (unfiltered). */
  applications: any[] = [];

  /** Subset of `applications` that belong to the currently selected student. */
  filteredApplications: any[] = [];

  /** All students — populates the "Viewing as" selector. */
  students: any[] = [];

  constructor(private api: ApiService, public studentService: StudentService) {}

  /**
   * On init: load the student list, default to the first student if none is selected,
   * then load and filter all applications for that student.
   */
  ngOnInit() {
    this.api.getStudents().subscribe(data => {
      this.students = data;
      if (data.length > 0 && this.studentService.selectedStudentId === 0) {
        // Default to first student only if none was previously selected
        this.studentService.selectedStudentId = data[0].id;
        this.studentService.selectedStudentName = data[0].name;
      }
      this.loadApplications();
    });
  }

  /** Updates the active student and re-filters the application list when the dropdown changes. */
  onStudentChange(event: Event) {
    const id = Number((event.target as HTMLSelectElement).value);
    const student = this.students.find(s => s.id === id);
    this.studentService.selectedStudentId = id;
    this.studentService.selectedStudentName = student?.name ?? '';
    this.filterApplications(); // no need to re-fetch; just re-filter the already loaded data
  }

  /** Fetches all applications from the API, then filters them for the selected student. */
  loadApplications() {
    this.api.getApplications().subscribe(data => {
      this.applications = data;
      this.filterApplications();
    });
  }

  /** Filters the full applications list to only those belonging to the selected student. */
  filterApplications() {
    this.filteredApplications = this.applications.filter(
      a => a.studentId === this.studentService.selectedStudentId
    );
  }
}
