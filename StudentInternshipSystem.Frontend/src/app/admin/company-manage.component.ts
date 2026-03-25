import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-company-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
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
            <h1 class="page-title">Companies</h1>
            <p class="page-sub">Manage partner organizations</p>
          </div>
          <div class="topbar-badge">{{ companies.length }} Total</div>
        </div>

        <div class="split">
          <!-- Table -->
          <div class="card">
            <div class="card-head">
              <h2>All Companies</h2>
            </div>
            <table class="table">
              <thead>
                <tr><th>#</th><th>Company</th><th>Location</th><th>Website</th></tr>
              </thead>
              <tbody>
                <tr *ngFor="let c of companies; let i = index">
                  <td class="idx">{{ i + 1 }}</td>
                  <td>
                    <div class="company-cell">
                      <div class="company-avatar">{{ c.name.charAt(0) }}</div>
                      <span class="company-name">{{ c.name }}</span>
                    </div>
                  </td>
                  <td><span class="loc-tag">📍 {{ c.location }}</span></td>
                  <td>
                    <a *ngIf="c.website" [href]="c.website" target="_blank" class="site-link">Visit ↗</a>
                    <span *ngIf="!c.website" class="no-site">—</span>
                  </td>
                </tr>
                <tr *ngIf="companies.length === 0">
                  <td colspan="4" class="empty">No companies yet. Add one →</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Form -->
          <div class="card form-card">
            <div class="card-head"><h2>Add New Company</h2></div>
            <form (ngSubmit)="addCompany()">
              <div class="field">
                <label>Company Name *</label>
                <input type="text" [(ngModel)]="newCompany.name" name="name" required placeholder="e.g. Google" class="input">
              </div>
              <div class="field">
                <label>Location *</label>
                <input type="text" [(ngModel)]="newCompany.location" name="location" required placeholder="e.g. Bangalore" class="input">
              </div>
              <div class="field">
                <label>Website URL</label>
                <input type="url" [(ngModel)]="newCompany.website" name="website" placeholder="https://example.com" class="input">
              </div>
              <button type="submit" class="btn-primary" [disabled]="!newCompany.name || !newCompany.location">
                Add Company
              </button>
              <div *ngIf="msg" class="toast-success">✓ {{ msg }}</div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    * { box-sizing: border-box; }
    .layout { display: flex; min-height: 100vh; background: #f1f5f9; }

    /* Sidebar */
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

    /* Main */
    .main { flex: 1; padding: 2rem; overflow-y: auto; }
    .topbar { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.75rem; }
    .page-title { font-size: 1.75rem; font-weight: 800; color: #0f172a; margin: 0 0 0.25rem; }
    .page-sub { color: #64748b; font-size: 0.9rem; margin: 0; }
    .topbar-badge { background: #e0e7ff; color: #4338ca; font-weight: 700; font-size: 0.85rem; padding: 0.35rem 0.9rem; border-radius: 100px; }

    .split { display: grid; grid-template-columns: 1fr 360px; gap: 1.5rem; align-items: start; }
    @media (max-width: 1024px) { .split { grid-template-columns: 1fr; } }

    /* Card */
    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); overflow: hidden; }
    .card-head { padding: 1.25rem 1.5rem; border-bottom: 1px solid #f1f5f9; }
    .card-head h2 { margin: 0; font-size: 1rem; font-weight: 700; color: #0f172a; }
    .form-card { padding: 1.5rem; }
    .form-card .card-head { padding: 0 0 1rem; border-bottom: none; margin-bottom: 1rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 1rem; }

    /* Table */
    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 0.75rem 1.25rem; text-align: left; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
    .table td { padding: 1rem 1.25rem; border-bottom: 1px solid #f8fafc; font-size: 0.9rem; color: #334155; vertical-align: middle; }
    .table tbody tr:last-child td { border-bottom: none; }
    .table tbody tr:hover td { background: #f8fafc; }
    .idx { color: #94a3b8; font-size: 0.8rem; width: 40px; }

    .company-cell { display: flex; align-items: center; gap: 0.75rem; }
    .company-avatar { width: 34px; height: 34px; border-radius: 8px; background: linear-gradient(135deg, #6366f1, #818cf8); color: white; font-weight: 800; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .company-name { font-weight: 600; color: #0f172a; }
    .loc-tag { font-size: 0.82rem; color: #475569; }
    .site-link { color: #6366f1; font-weight: 600; font-size: 0.85rem; text-decoration: none; }
    .site-link:hover { text-decoration: underline; }
    .no-site { color: #cbd5e1; }
    .empty { text-align: center; padding: 3rem; color: #94a3b8; font-style: italic; }

    /* Form */
    .field { margin-bottom: 1rem; }
    .field label { display: block; font-size: 0.82rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem; }
    .input { width: 100%; padding: 0.65rem 0.85rem; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 0.9rem; color: #0f172a; background: #f8fafc; transition: border-color 0.15s; outline: none; }
    .input:focus { border-color: #6366f1; background: white; box-shadow: 0 0 0 3px rgba(99,102,241,0.1); }
    .btn-primary { width: 100%; padding: 0.75rem; background: #6366f1; color: white; border: none; border-radius: 8px; font-size: 0.95rem; font-weight: 600; cursor: pointer; margin-top: 0.5rem; transition: background 0.15s; }
    .btn-primary:hover:not(:disabled) { background: #4f46e5; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .toast-success { margin-top: 0.75rem; padding: 0.75rem 1rem; background: #f0fdf4; color: #166534; border-radius: 8px; border-left: 3px solid #22c55e; font-size: 0.875rem; font-weight: 600; }
  `]
})
/**
 * Admin company management component.
 * Displays the full list of companies and provides a form to add new ones.
 */
export class CompanyManageComponent implements OnInit {
  /** List of all companies fetched from the API. */
  companies: any[] = [];

  /** Model bound to the "Add New Company" form fields. */
  newCompany = { name: '', location: '', website: '' };

  /** Success message shown briefly after a company is added. */
  msg = '';

  constructor(private api: ApiService) {}

  /** Loads all companies when the component initialises. */
  ngOnInit() {
    this.api.getCompanies().subscribe(data => this.companies = data);
  }

  /**
   * Submits the new company form.
   * Guards against empty required fields, then refreshes the companies list
   * and shows a temporary success message after the API call succeeds.
   */
  addCompany() {
    if (!this.newCompany.name || !this.newCompany.location) return;
    this.api.addCompany(this.newCompany).subscribe(() => {
      this.msg = 'Company added successfully!';
      this.newCompany = { name: '', location: '', website: '' }; // reset form
      this.api.getCompanies().subscribe(data => this.companies = data); // refresh list
      setTimeout(() => this.msg = '', 3000); // auto-dismiss the success toast
    });
  }
}
