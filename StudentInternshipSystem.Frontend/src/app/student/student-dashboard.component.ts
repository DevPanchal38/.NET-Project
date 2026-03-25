import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-student-dashboard',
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
            <h1 class="page-title">Dashboard</h1>
            <p class="page-sub">Track your internship journey</p>
          </div>
          <div class="student-selector" *ngIf="students.length > 0">
            <span class="selector-label">Viewing as:</span>
            <select class="selector-select" (change)="onStudentChange($event)">
              <option *ngFor="let s of students" [value]="s.id">{{ s.name }}</option>
            </select>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card blue">
            <div class="stat-icon">📑</div>
            <div class="stat-num">{{ stats?.appliedInternships ?? 0 }}</div>
            <div class="stat-label">Applied</div>
          </div>
          <div class="stat-card green">
            <div class="stat-icon">⭐</div>
            <div class="stat-num">{{ stats?.selectedInternships ?? 0 }}</div>
            <div class="stat-label">Selected</div>
          </div>
          <div class="stat-card orange">
            <div class="stat-icon">⏳</div>
            <div class="stat-num">{{ stats?.pendingApplications ?? 0 }}</div>
            <div class="stat-label">Pending</div>
          </div>
          <div class="stat-card violet">
            <div class="stat-icon">🔔</div>
            <div class="stat-num">{{ stats?.totalAvailableInternships ?? 0 }}</div>
            <div class="stat-label">Available</div>
          </div>
        </div>

        <div class="hero-card">
          <div class="hero-text">
            <h2>Kickstart Your Career 🚀</h2>
            <p>Hundreds of internship opportunities are waiting for you. Start applying today and land your dream role.</p>
            <a routerLink="/student/internships" class="hero-btn">Browse Internships →</a>
          </div>
          <div class="hero-emoji">🎓</div>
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
    .topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.75rem; flex-wrap: wrap; gap: 1rem; }
    .page-title { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0 0 0.25rem; }
    .page-sub { color: #64748b; font-size: 0.9rem; margin: 0; }

    .student-selector { display: flex; align-items: center; gap: 0.6rem; background: white; padding: 0.5rem 0.75rem 0.5rem 1rem; border-radius: 10px; border: 1.5px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .selector-label { font-size: 0.82rem; font-weight: 600; color: #64748b; white-space: nowrap; }
    .selector-select { border: none; outline: none; font-size: 0.9rem; font-weight: 600; color: #0f172a; background: transparent; cursor: pointer; }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
    .stat-card { background: white; border-radius: 12px; padding: 1.5rem; text-align: center; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); transition: transform 0.15s; }
    .stat-card:hover { transform: translateY(-2px); }
    .stat-icon { font-size: 1.75rem; margin-bottom: 0.6rem; }
    .stat-num { font-size: 2.25rem; font-weight: 800; color: #0f172a; line-height: 1; margin-bottom: 0.3rem; }
    .stat-label { font-size: 0.82rem; color: #64748b; font-weight: 500; }
    .blue .stat-num { color: #2563eb; }
    .green .stat-num { color: #16a34a; }
    .orange .stat-num { color: #ea580c; }
    .violet .stat-num { color: #7c3aed; }

    .hero-card { background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); border-radius: 16px; padding: 2.5rem; display: flex; justify-content: space-between; align-items: center; overflow: hidden; position: relative; }
    .hero-text { color: white; max-width: 480px; }
    .hero-text h2 { font-size: 1.6rem; font-weight: 800; margin: 0 0 0.75rem; color: white; }
    .hero-text p { font-size: 0.95rem; opacity: 0.85; margin: 0 0 1.5rem; line-height: 1.6; }
    .hero-btn { display: inline-block; background: white; color: #4f46e5; font-weight: 700; padding: 0.7rem 1.5rem; border-radius: 8px; text-decoration: none; font-size: 0.9rem; transition: transform 0.15s; }
    .hero-btn:hover { transform: translateY(-1px); }
    .hero-emoji { font-size: 6rem; opacity: 0.15; position: absolute; right: 2rem; bottom: -0.5rem; }
  `]
})
/**
 * Student dashboard component.
 * Shows personal stats (applied, selected, pending, available) for the selected student.
 * A dropdown lets the user switch between students since there is no auth system.
 */
export class StudentDashboardComponent implements OnInit {
  /** Stats returned by GET /api/Dashboard/student for the currently selected student. */
  stats: any = {};

  /** All students — used to populate the "Viewing as" selector. */
  students: any[] = [];

  constructor(private api: ApiService) {}

  /**
   * On init: loads the student list, then immediately loads stats for the
   * first student so the dashboard is not empty on first render.
   * An initial fetch with id=0 is fired to avoid a blank screen while
   * the student list is loading.
   */
  ngOnInit() {
    this.api.getStudentStats(0).subscribe({ next: d => this.stats = d || {}, error: () => {} });
    this.api.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        if (data.length > 0) {
          // Load stats for the first student in the list by default
          this.api.getStudentStats(data[0].id).subscribe({ next: d => this.stats = d || {}, error: () => {} });
        }
      },
      error: () => {}
    });
  }

  /** Refreshes the stats when the admin switches the selected student via the dropdown. */
  onStudentChange(event: Event) {
    const id = Number((event.target as HTMLSelectElement).value);
    this.api.getStudentStats(id).subscribe({ next: d => this.stats = d || {}, error: () => {} });
  }
}
