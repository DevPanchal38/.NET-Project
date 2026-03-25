import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

/**
 * Central HTTP service for communicating with the .NET backend API.
 * All methods map to specific API controller endpoints.
 * The base URL is read from the environment configuration.
 */
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // ─── Dashboard ───────────────────────────────────────────────────────────

  /** Fetches system-wide stats for the admin overview page. */
  getAdminStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/Dashboard/admin`);
  }

  /** Fetches per-student stats (applied, selected, pending counts) for the student dashboard. */
  getStudentStats(studentId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/Dashboard/student?studentId=${studentId}`);
  }

  // ─── Students ────────────────────────────────────────────────────────────

  /** Returns all student records. Used to populate the "viewing as" selector dropdowns. */
  getStudents(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Users`);
  }

  // ─── Companies ───────────────────────────────────────────────────────────

  /** Returns all companies. Used in both the admin companies page and the internship form dropdown. */
  getCompanies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Companies`);
  }

  /** Creates a new company. */
  addCompany(company: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Companies`, company);
  }

  // ─── Internships ─────────────────────────────────────────────────────────

  /** Returns all internship postings with company name resolved. */
  getInternships(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Internships`);
  }

  /** Creates a new internship posting. */
  addInternship(internship: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Internships`, internship);
  }

  // ─── Applications ────────────────────────────────────────────────────────

  /** Returns all applications (all students). Used by the admin review page and filtered locally for students. */
  getApplications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/Applications`);
  }

  /** Submits a new application for a student to an internship. */
  apply(internshipId: number, studentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/Applications`, { internshipId, studentId });
  }

  /** Updates the review status of an application (Pending / Selected / Rejected). */
  updateApplicationStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/Applications/${id}/status`, { status });
  }
}
