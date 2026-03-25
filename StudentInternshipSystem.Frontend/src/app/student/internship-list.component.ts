import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { StudentService } from '../services/student.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-internship-list',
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
            <h1 class="page-title">Browse Internships</h1>
            <p class="page-sub">{{ internships.length }} opportunities available</p>
          </div>
          <div class="student-selector" *ngIf="students.length > 0">
            <span class="selector-label">Applying as:</span>
            <select class="selector-select" (change)="onStudentChange($event)">
              <option *ngFor="let s of students" [value]="s.id" [selected]="s.id === studentService.selectedStudentId">{{ s.name }}</option>
            </select>
          </div>
        </div>

        <div class="grid" *ngIf="internships.length > 0">
          <div class="card" *ngFor="let i of internships">
            <div class="card-top">
              <div class="company-logo">{{ i.companyName?.charAt(0) }}</div>
              <span class="open-badge">Open</span>
            </div>
            <div class="card-body">
              <h3 class="title">{{ i.title }}</h3>
              <p class="company">🏢 {{ i.companyName }}</p>
              <p class="desc">{{ i.description }}</p>
            </div>
            <div class="card-meta">
              <span class="tag">⏱ {{ i.duration }}</span>
              <span class="tag green">💰 {{ i.stipend != null ? '₹' + (i.stipend | number) : 'Unpaid' }}</span>
            </div>
            <button class="apply-btn" (click)="apply(i.id)" [disabled]="applying === i.id || appliedIds.has(i.id)">
              <span *ngIf="applying === i.id">Applying...</span>
              <span *ngIf="appliedIds.has(i.id) && applying !== i.id">✓ Applied</span>
              <span *ngIf="!appliedIds.has(i.id) && applying !== i.id">Apply Now</span>
            </button>
          </div>
        </div>

        <div class="empty-state" *ngIf="internships.length === 0">
          <div class="empty-icon">📂</div>
          <p>No internships available at the moment.</p>
        </div>

        <div *ngIf="msg" class="toast" [class.toast-success]="msgType==='success'" [class.toast-error]="msgType==='error'">
          {{ msg }}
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

    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.25rem; }

    .card { background: white; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.06); padding: 1.5rem; display: flex; flex-direction: column; transition: box-shadow 0.15s, transform 0.15s; }
    .card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1); transform: translateY(-2px); }

    .card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .company-logo { width: 42px; height: 42px; border-radius: 10px; background: linear-gradient(135deg, #6366f1, #818cf8); color: white; font-weight: 800; font-size: 1.1rem; display: flex; align-items: center; justify-content: center; }
    .open-badge { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; background: #dcfce7; color: #166534; padding: 0.25rem 0.6rem; border-radius: 100px; }

    .card-body { flex: 1; margin-bottom: 1rem; }
    .title { font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0 0 0.3rem; }
    .company { font-size: 0.82rem; font-weight: 600; color: #6366f1; margin: 0 0 0.6rem; }
    .desc { font-size: 0.82rem; color: #64748b; line-height: 1.5; margin: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

    .card-meta { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
    .tag { font-size: 0.78rem; font-weight: 600; padding: 0.3rem 0.65rem; border-radius: 6px; background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; }
    .tag.green { background: #f0fdf4; color: #16a34a; border-color: #bbf7d0; }

    .apply-btn { width: 100%; padding: 0.7rem; border: none; border-radius: 8px; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.15s; background: #6366f1; color: white; }
    .apply-btn:hover:not(:disabled) { background: #4f46e5; }
    .apply-btn:disabled { opacity: 0.6; cursor: not-allowed; background: #94a3b8; }

    .empty-state { text-align: center; padding: 5rem; color: #94a3b8; }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; }

    .toast { position: fixed; bottom: 2rem; right: 2rem; padding: 0.9rem 1.5rem; border-radius: 10px; font-weight: 600; font-size: 0.9rem; box-shadow: 0 4px 16px rgba(0,0,0,0.15); z-index: 1000; }
    .toast-success { background: #16a34a; color: white; }
    .toast-error { background: #dc2626; color: white; }
  `]
})
/**
 * Student internship browse component.
 * Displays all available internships as cards. Students can apply to any listing.
 * Already-applied internships show a "✓ Applied" disabled button.
 * After a successful application the user is redirected to their applications page.
 */
export class InternshipListComponent implements OnInit {
  /** All internship postings fetched from the API. */
  internships: any[] = [];

  /** All students — populates the "Applying as" selector. */
  students: any[] = [];

  /** Set of internship IDs the currently selected student has already applied to. */
  appliedIds = new Set<number>();

  /** ID of the internship currently being submitted; used to show a loading state on the button. */
  applying: number | null = null;

  /** Toast message text. */
  msg = '';

  /** Toast style: 'success' | 'error'. */
  msgType = '';

  constructor(
    private api: ApiService,
    public studentService: StudentService,  // public so the template can read selectedStudentId
    private router: Router
  ) {}

  /**
   * On init: load all internships and the student list.
   * If no student is selected yet, default to the first student in the list.
   * Then load the set of already-applied internship IDs for that student.
   */
  ngOnInit() {
    this.api.getInternships().subscribe(data => this.internships = data);
    this.api.getStudents().subscribe(data => {
      this.students = data;
      if (data.length > 0 && this.studentService.selectedStudentId === 0) {
        // Set the default student only if none was previously selected
        this.studentService.selectedStudentId = data[0].id;
        this.studentService.selectedStudentName = data[0].name;
      }
      this.loadAppliedIds();
    });
  }

  /** Updates the active student in the shared service and refreshes the applied-IDs set. */
  onStudentChange(event: Event) {
    const id = Number((event.target as HTMLSelectElement).value);
    const student = this.students.find(s => s.id === id);
    this.studentService.selectedStudentId = id;
    this.studentService.selectedStudentName = student?.name ?? '';
    this.loadAppliedIds(); // refresh "already applied" state for the new student
  }

  /**
   * Fetches all applications and builds a Set of internship IDs
   * that the currently selected student has already applied to.
   * Used to disable the Apply button on those cards.
   */
  loadAppliedIds() {
    this.api.getApplications().subscribe(apps => {
      this.appliedIds = new Set(
        apps
          .filter((a: any) => a.studentId === this.studentService.selectedStudentId)
          .map((a: any) => a.internshipId)
      );
    });
  }

  /**
   * Submits an application for the selected student to the given internship.
   * Sets `applying` to show a loading state, adds the ID to appliedIds on success,
   * then redirects to the applications page after a short delay.
   * Displays an error toast on failure (e.g. duplicate application).
   */
  apply(internshipId: number) {
    const studentId = this.studentService.selectedStudentId;
    if (!studentId) return; // no student selected — should not happen in normal flow
    this.applying = internshipId; // mark this card as loading
    this.api.apply(internshipId, studentId).subscribe({
      next: () => {
        this.appliedIds.add(internshipId); // immediately disable the button
        this.applying = null;
        this.msg = '✓ Applied successfully! Redirecting to your applications...';
        this.msgType = 'success';
        setTimeout(() => {
          this.msg = '';
          this.router.navigate(['/student/applications']); // redirect after 1.5 s
        }, 1500);
      },
      error: (err) => {
        this.applying = null;
        this.msg = err?.error ?? 'Already applied to this internship';
        this.msgType = 'error';
        setTimeout(() => this.msg = '', 3000); // auto-dismiss error toast
      }
    });
  }
}
