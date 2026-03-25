import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin/admin-dashboard.component';
import { CompanyManageComponent } from './admin/company-manage.component';
import { InternshipManageComponent } from './admin/internship-manage.component';
import { ApplicationReviewComponent } from './admin/application-review.component';
import { StudentDashboardComponent } from './student/student-dashboard.component';
import { InternshipListComponent } from './student/internship-list.component';
import { StudentApplicationsComponent } from './student/student-applications.component';

/**
 * Application route definitions.
 *
 * The app is split into two portals:
 *  - /admin/*   — Admin portal (overview, companies, internships, application review)
 *  - /student/* — Student portal (dashboard, browse internships, my applications)
 *
 * The default route redirects to /student.
 * runGuardsAndResolvers: 'always' ensures components reload on same-URL navigation.
 * The wildcard '**' catches any unknown URL and redirects to /student.
 */
export const routes: Routes = [
  { path: '', redirectTo: '/student', pathMatch: 'full' },

  // Admin Routes
  { path: 'admin', component: AdminDashboardComponent, runGuardsAndResolvers: 'always' },
  { path: 'admin/companies', component: CompanyManageComponent, runGuardsAndResolvers: 'always' },
  { path: 'admin/internships', component: InternshipManageComponent, runGuardsAndResolvers: 'always' },
  { path: 'admin/applications', component: ApplicationReviewComponent, runGuardsAndResolvers: 'always' },

  // Student Routes
  { path: 'student', component: StudentDashboardComponent, runGuardsAndResolvers: 'always' },
  { path: 'student/internships', component: InternshipListComponent, runGuardsAndResolvers: 'always' },
  { path: 'student/applications', component: StudentApplicationsComponent, runGuardsAndResolvers: 'always' },

  { path: '**', redirectTo: '/student' } // Fallback — redirect unknown paths to student portal
];
