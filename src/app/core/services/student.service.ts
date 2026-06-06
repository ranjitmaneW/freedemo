import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StudentService {

  private students: any[] = [];

  addStudent(admission: any) {
    const student = {
      studentId: 'STD-' + Date.now(),
      name: admission.name,
      course: admission.course,

      // Finance
      fees: {
        total: admission.finalFees,
        paid: 0,
        due: admission.finalFees
      },

      // Academics
      batch: 'Morning Batch',
      trainer: 'Trainer-1',
      attendance: {
        percentage: 0,
        absents: 0
      },

      // Assessment
      assessment: {
        score: 0,
        grade: 'NA'
      },

      // Placement
      placement: {
        status: 'Not Started',
        company: null
      },

      status: 'Active'
    };

    this.students.push(student);
    return student;
  }

  getStudents() {
    return this.students;
  }
}
