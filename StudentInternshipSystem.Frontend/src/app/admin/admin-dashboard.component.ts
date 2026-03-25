import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
            <h1 class="page-title">Overview</h1>
            <p class="page-sub">Welcome back, Admin</p>
          </div>
          <div class="live-badge">● Live</div>
        </div>

        <div class="stats-grid">
          <div class="stat-card blue">
            <div class="stat-icon-wrap">👥</div>
            <div class="stat-body">
              <div class="stat-num">{{ stats?.totalStudents ?? 0 }}</div>
              <div class="stat-label">Students</div>
            </div>
          </div>
          <div class="stat-card violet">
            <div class="stat-icon-wrap">🏢</div>
            <div class="stat-body">
              <div class="stat-num">{{ stats?.totalCompanies ?? 0 }}</div>
              <div class="stat-label">Companies</div>
            </div>
          </div>
          <div class="stat-card green">
            <div class="stat-icon-wrap">💼</div>
            <div class="stat-body">
              <div class="stat-num">{{ stats?.totalInternships ?? 0 }}</div>
              <div class="stat-label">Internships</div>
            </div>
          </div>
          <div class="stat-card orange">
            <div class="stat-icon-wrap">⏳</div>
            <div class="stat-body">
              <div class="stat-num">{{ stats?.pendingApplications ?? 0 }}</div>
              <div class="stat-label">Pending Reviews</div>
            </div>
          </div>
          <div class="stat-card teal">
            <div class="stat-icon-wrap">📑</div>
            <div class="stat-body">
              <div class="stat-num">{{ stats?.totalApplications ?? 0 }}</div>
              <div class="stat-label">Total Applications</div>
            </div>
          </div>
        </div>

        <div class="cards-row">
          <div class="card quick-links">
            <div class="card-head"><h2>Quick Actions</h2></div>
            <div class="quick-grid">
              <a routerLink="/admin/companies" class="quick-item">
                <div class="quick-icon blue-bg">🏢</div>
                <span>Manage Companies</span>
              </a>
              <a routerLink="/admin/internships" class="quick-item">
                <div class="quick-icon violet-bg">💼</div>
                <span>Manage Internships</span>
              </a>
              <a routerLink="/admin/applications" class="quick-item">
                <div class="quick-icon green-bg">📝</div>
                <span>Review Applications</span>
              </a>
              <a routerLink="/student" class="quick-item">
                <div class="quick-icon orange-bg">🎓</div>
                <span>Student Portal</span>
              </a>
            </div>
          </div>

          <div class="card status-card">
            <div class="card-head"><h2>System Status</h2></div>
            <div class="status-list">
              <div class="status-row">
                <span class="dot green-dot"></span>
                <span>API Server <strong>127.0.0.1:5000</strong></span>
                <span class="online-tag">Online</span>
              </div>
              <div class="status-row">
                <span class="dot green-dot"></span>
                <span>SQLite Database</span>
                <span class="online-tag">Connected</span>
              </div>
              <div class="status-row">
                <span class="dot green-dot"></span>
                <span>Angular Frontend</span>
                <span class="online-tag">Running</span>
              </div>
            </div>
          </div>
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
    .live-badge { background: #dcfce7; color: #166534; font-weight: 700; font-size: 0.8rem; padding: 0.35rem 0.9rem; border-radius: 100px; }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
    .stat-card { background: white; border-radius: 12px; padding: 1.25rem; display: flex; align-items: center; gap: 1rem; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .stat-icon-wrap { font-size: 1.5rem; width: 46px; height: 46px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .blue .stat-icon-wrap { background: #eff6ff; }
    .violet .stat-icon-wrap { background: #f5f3ff; }
    .green .stat-icon-wrap { background: #f0fdf4; }
    .orange .stat-icon-wrap { background: #fff7ed; }
    .teal .stat-icon-wrap { background: #f0fdfa; }
    .stat-num { font-size: 1.75rem; font-weight: 800; color: #0f172a; line-height: 1; }
    .stat-label { font-size: 0.8rem; color: #64748b; font-weight: 500; margin-top: 0.2rem; }

    .cards-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    @media (max-width: 900px) { .cards-row { grid-template-columns: 1fr; } }

    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); overflow: hidden; }
    .card-head { padding: 1.1rem 1.5rem; border-bottom: 1px solid #f1f5f9; }
    .card-head h2 { margin: 0; font-size: 0.95rem; font-weight: 700; color: #0f172a; }

    .quick-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; padding: 1.25rem; }
    .quick-item { display: flex; flex-direction: column; align-items: center; gap: 0.6rem; padding: 1.1rem; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0; text-decoration: none; color: #334155; font-size: 0.82rem; font-weight: 600; text-align: center; transition: all 0.15s; cursor: pointer; }
    .quick-item:hover { background: #f1f5f9; border-color: #c7d2fe; color: #4338ca; transform: translateY(-1px); }
    .quick-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
    .blue-bg { background: #eff6ff; } .violet-bg { background: #f5f3ff; } .green-bg { background: #f0fdf4; } .orange-bg { background: #fff7ed; }

    .status-list { padding: 1.25rem 1.5rem; display: flex; flex-direction: column; gap: 0.9rem; }
    .status-row { display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; color: #475569; }
    .status-row strong { color: #0f172a; }
    .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .green-dot { background: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,0.2); }
    .online-tag { margin-left: auto; font-size: 0.75rem; font-weight: 700; color: #16a34a; background: #dcfce7; padding: 0.2rem 0.6rem; border-radius: 100px; }
  `]
})
/**
 * Admin overview dashboard component.
 * Displays system-wide statistics (students, companies, internships,
 * total and pending applications) fetched from the Dashboard API on init.
 */
export class AdminDashboardComponent implements OnInit {
  /** Holds the stats object returned by GET /api/Dashboard/admin. */
  stats: any = {};

  constructor(private api: ApiService) {}

  /** Fetches admin stats when the component initialises. Falls back to an empty object on error. */
  ngOnInit() {
    this.api.getAdminStats().subscribe({
      next: (data) => { this.stats = data || {}; },
      error: () => { this.stats = {}; }
    });
  }
}
