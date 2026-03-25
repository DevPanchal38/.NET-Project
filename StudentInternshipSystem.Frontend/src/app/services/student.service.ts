import { Injectable } from '@angular/core';

/**
 * Lightweight shared-state service for tracking which student is currently
 * "active" in the student portal.
 *
 * Because the app has no authentication, the user can switch between students
 * via a dropdown. This service holds the selected student's ID and name so
 * that multiple components (InternshipList, StudentApplications) stay in sync.
 */
@Injectable({ providedIn: 'root' })
export class StudentService {
  /** ID of the currently selected student. 0 means no student is selected yet. */
  selectedStudentId: number = 0;

  /** Display name of the currently selected student. */
  selectedStudentName: string = '';
}
