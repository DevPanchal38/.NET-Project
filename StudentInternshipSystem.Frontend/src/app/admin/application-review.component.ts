import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-application-review',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-logo">
          <span class="logo-icon">🚀</span>
          <span class="logo-text">Admin Panel</span>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}"><span>📊</span> Overview</a>
          <a routerLink="/admin/companies" routerLinkActive="active"><span>🏢</span> Companies</a>
          <a routerLink="/admin/internships" routerLinkActive="active"><span>💼</span> Internships</a>
          <a routerLink="/admin/applications" routerLinkActive="active"><span>📝</span> Applications</a>
        </nav>
        <div class="sidebar-bottom">
          <a routerLink="/student" class="switch-link"><span>🎓</span> Student Portal</a>
        </div>
      </aside>

      <main class="main">
        <div class="topbar">
          <div>
            <h1 class="page-title">Applications</h1>
            <p class="page-sub">Review and update application statuses</p>
          </div>
          <div class="topbar-badge">{{ applications.length }} Total</div>
        </div>

        <div class="card">
          <div class="card-head">
            <h2>All Applications</h2>
          </div>
          <table class="table">
            <thead>
              <tr><th>#</th><th>Student</th><th>Internship</th><th>Company</th><th>Applied</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of applications; let i = index">
                <td class="idx">{{ i + 1 }}</td>
                <td>
                  <div class="student-cell">
                    <div class="avatar">{{ a.studentName?.charAt(0) }}</div>
                    <span class="student-name">{{ a.studentName }}</span>
                  </div>
                </td>
                <td class="title-col">{{ a.internshipTitle }}</td>
                <td><span class="company-tag">{{ a.companyName }}</span></td>
                <td class="date-col">{{ a.appliedDate | date:'dd MMM yyyy' }}</td>
                <td>
                  <span class="badge" [ngClass]="a.status.toLowerCase()">{{ a.status }}</span>
                </td>
                <td>
                  <select class="status-select" [value]="a.status" (change)="updateStatus(a, $event)">
                    <option value="Pending">Pending</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
              </tr>
              <tr *ngIf="applications.length === 0">
                <td colspan="7" class="empty">No applications found</td>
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
    .topbar { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.75rem; }
    .page-title { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0 0 0.25rem; }
    .page-sub { color: #64748b; font-size: 0.9rem; margin: 0; }
    .topbar-badge { background: #e0e7ff; color: #4338ca; font-weight: 700; font-size: 0.85rem; padding: 0.35rem 0.9rem; border-radius: 100px; }

    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); overflow: hidden; }
    .card-head { padding: 1.25rem 1.5rem; border-bottom: 1px solid #f1f5f9; }
    .card-head h2 { margin: 0; font-size: 1rem; font-weight: 700; color: #0f172a; }

    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 0.75rem 1rem; text-align: left; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
    .table td { padding: 0.9rem 1rem; border-bottom: 1px solid #f8fafc; font-size: 0.875rem; color: #334155; vertical-align: middle; }
    .table tbody tr:last-child td { border-bottom: none; }
    .table tbody tr:hover td { background: #fafafa; }
    .idx { color: #94a3b8; font-size: 0.8rem; width: 36px; }
    .title-col { max-width: 180px; font-weight: 600; color: #0f172a; }
    .date-col { white-space: nowrap; color: #64748b; font-size: 0.82rem; }

    .student-cell { display: flex; align-items: center; gap: 0.6rem; }
    .avatar { width: 30px; height: 30px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #818cf8); color: white; font-weight: 700; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .student-name { font-weight: 600; color: #0f172a; white-space: nowrap; }
    .company-tag { background: #eff6ff; color: #1d4ed8; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; white-space: nowrap; }

    .badge { padding: 0.3rem 0.65rem; border-radius: 100px; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; white-space: nowrap; }
    .badge.pending  { background: #fef3c7; color: #92400e; }
    .badge.selected { background: #dcfce7; color: #166534; }
    .badge.rejected { background: #fee2e2; color: #991b1b; }

    .status-select { padding: 0.4rem 0.6rem; border: 1.5px solid #e2e8f0; border-radius: 6px; font-size: 0.82rem; font-weight: 500; background: #f8fafc; color: #334155; cursor: pointer; outline: none; }
    .status-select:focus { border-color: #6366f1; }
    .empty { text-align: center; padding: 3rem; color: #94a3b8; font-style: italic; }
  `]
})
/**
 * Admin application review component.
 * Lists all student applications and allows admins to change each
 * application's status (Pending / Selected / Rejected) via a dropdown.
 */
export class ApplicationReviewComponent implements OnInit {
  /** Full list of applications loaded from the API. */
  applications: any[] = [];

  constructor(private api: ApiService) {}

  /** Loads all applications on component init. */
  ngOnInit() {
    this.api.getApplications().subscribe(data => this.applications = data);
  }

  /**
   * Called when the admin changes the status dropdown for an application.
   * Skips the API call if the value hasn't actually changed, then updates
   * the local object on success so the UI reflects the change immediately.
   */
  updateStatus(app: any, event: Event) {
    const newStatus = (event.target as HTMLSelectElement).value;
    if (app.status === newStatus) return; // no-op if status is unchanged
    this.api.updateApplicationStatus(app.id, newStatus).subscribe(() => {
      app.status = newStatus; // optimistic update of the local model
    });
  }
}
