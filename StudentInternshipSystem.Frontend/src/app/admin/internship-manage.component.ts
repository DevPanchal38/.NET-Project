import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-internship-manage',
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
            <h1 class="page-title">Internships</h1>
            <p class="page-sub">Create and manage internship postings</p>
          </div>
          <div class="topbar-badge">{{ internships.length }} Postings</div>
        </div>

        <div class="split">
          <!-- Table -->
          <div class="card">
            <div class="card-head"><h2>All Internships</h2></div>
            <table class="table">
              <thead>
                <tr><th>#</th><th>Title</th><th>Company</th><th>Duration</th><th>Stipend</th></tr>
              </thead>
              <tbody>
                <tr *ngFor="let i of internships; let idx = index">
                  <td class="idx">{{ idx + 1 }}</td>
                  <td>
                    <div class="title-cell">
                      <div class="title-icon">💼</div>
                      <div>
                        <div class="title-text">{{ i.title }}</div>
                        <div class="title-desc">{{ i.description | slice:0:50 }}...</div>
                      </div>
                    </div>
                  </td>
                  <td><span class="company-tag">{{ i.companyName }}</span></td>
                  <td><span class="duration-tag">⏱ {{ i.duration }}</span></td>
                  <td><span class="stipend-tag">{{ i.stipend != null ? '₹' + (i.stipend | number) : 'Unpaid' }}</span></td>
                </tr>
                <tr *ngIf="internships.length === 0">
                  <td colspan="5" class="empty">No internships yet. Create one →</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Form -->
          <div class="card form-card">
            <div class="card-head"><h2>Create Internship</h2></div>
            <form (ngSubmit)="addInternship()">
              <div class="field">
                <label>Title *</label>
                <input type="text" [(ngModel)]="newInternship.title" name="title" required placeholder="e.g. Frontend Developer Intern" class="input">
              </div>
              <div class="field">
                <label>Company *</label>
                <select [(ngModel)]="newInternship.companyId" name="companyId" required class="input">
                  <option value="">— Select Company —</option>
                  <option *ngFor="let c of companies" [value]="c.id">{{ c.name }}</option>
                </select>
              </div>
              <div class="field">
                <label>Description *</label>
                <textarea [(ngModel)]="newInternship.description" name="description" required rows="3" placeholder="Describe the role..." class="input textarea"></textarea>
              </div>
              <div class="field">
                <label>Duration *</label>
                <input type="text" [(ngModel)]="newInternship.duration" name="duration" required placeholder="e.g. 3 Months" class="input">
              </div>
              <div class="field">
                <label>Stipend (₹)</label>
                <input type="number" [(ngModel)]="newInternship.stipend" name="stipend" placeholder="Leave blank for unpaid" class="input">
              </div>
              <button type="submit" class="btn-primary" [disabled]="!newInternship.title || !newInternship.companyId">
                Create Internship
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

    .split { display: grid; grid-template-columns: 1fr 360px; gap: 1.5rem; align-items: start; }
    @media (max-width: 1100px) { .split { grid-template-columns: 1fr; } }

    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); overflow: hidden; }
    .card-head { padding: 1.25rem 1.5rem; border-bottom: 1px solid #f1f5f9; }
    .card-head h2 { margin: 0; font-size: 1rem; font-weight: 700; color: #0f172a; }
    .form-card { padding: 1.5rem; overflow: visible; }
    .form-card .card-head { padding: 0 0 1rem; border-bottom: 1px solid #f1f5f9; margin-bottom: 1rem; }

    .table { width: 100%; border-collapse: collapse; }
    .table th { padding: 0.75rem 1.25rem; text-align: left; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
    .table td { padding: 0.9rem 1.25rem; border-bottom: 1px solid #f8fafc; font-size: 0.875rem; color: #334155; vertical-align: middle; }
    .table tbody tr:last-child td { border-bottom: none; }
    .table tbody tr:hover td { background: #f8fafc; }
    .idx { color: #94a3b8; font-size: 0.8rem; width: 36px; }

    .title-cell { display: flex; align-items: center; gap: 0.75rem; }
    .title-icon { width: 32px; height: 32px; border-radius: 8px; background: #f5f3ff; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; flex-shrink: 0; }
    .title-text { font-weight: 600; color: #0f172a; font-size: 0.875rem; }
    .title-desc { font-size: 0.75rem; color: #94a3b8; margin-top: 0.1rem; }
    .company-tag { background: #eff6ff; color: #1d4ed8; padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.78rem; font-weight: 600; }
    .duration-tag { color: #475569; font-size: 0.82rem; }
    .stipend-tag { font-weight: 700; color: #059669; font-size: 0.875rem; }
    .empty { text-align: center; padding: 3rem; color: #94a3b8; font-style: italic; }

    .field { margin-bottom: 1rem; }
    .field label { display: block; font-size: 0.82rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem; }
    .input { width: 100%; padding: 0.65rem 0.85rem; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 0.9rem; color: #0f172a; background: #f8fafc; transition: border-color 0.15s; outline: none; font-family: inherit; }
    .input:focus { border-color: #6366f1; background: white; box-shadow: 0 0 0 3px rgba(99,102,241,0.1); }
    .textarea { resize: vertical; min-height: 80px; }
    .btn-primary { width: 100%; padding: 0.75rem; background: #6366f1; color: white; border: none; border-radius: 8px; font-size: 0.95rem; font-weight: 600; cursor: pointer; margin-top: 0.5rem; transition: background 0.15s; }
    .btn-primary:hover:not(:disabled) { background: #4f46e5; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .toast-success { margin-top: 0.75rem; padding: 0.75rem 1rem; background: #f0fdf4; color: #166534; border-radius: 8px; border-left: 3px solid #22c55e; font-size: 0.875rem; font-weight: 600; }
  `]
})
/**
 * Admin internship management component.
 * Shows all internship postings in a table and provides a form to create new ones.
 */
export class InternshipManageComponent implements OnInit {
  /** List of all internship postings fetched from the API. */
  internships: any[] = [];

  /** List of companies used to populate the company selector in the create form. */
  companies: any[] = [];

  /** Model bound to the "Create Internship" form fields. companyId starts as '' for the placeholder option. */
  newInternship: any = { title: '', description: '', companyId: '', duration: '', stipend: null };

  /** Success message shown briefly after an internship is created. */
  msg = '';

  constructor(private api: ApiService) {}

  /** Loads internships and companies in parallel when the component initialises. */
  ngOnInit() {
    this.api.getInternships().subscribe(data => this.internships = data);
    this.api.getCompanies().subscribe(data => this.companies = data);
  }

  /**
   * Submits the new internship form.
   * Guards against empty required fields, coerces companyId to a number (select value
   * is always a string), then refreshes the list and shows a temporary success toast.
   */
  addInternship() {
    if (!this.newInternship.title || !this.newInternship.companyId) return;
    // The HTML select returns a string; parse it to int before sending to the API
    const payload = { ...this.newInternship, companyId: parseInt(this.newInternship.companyId, 10) };
    this.api.addInternship(payload).subscribe(() => {
      this.msg = 'Internship created successfully!';
      this.newInternship = { title: '', description: '', companyId: '', duration: '', stipend: null }; // reset form
      this.api.getInternships().subscribe(data => this.internships = data); // refresh list
      setTimeout(() => this.msg = '', 3000); // auto-dismiss the success toast
    });
  }
}
