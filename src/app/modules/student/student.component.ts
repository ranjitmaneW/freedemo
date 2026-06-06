import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../core/services/student.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html'
})
export class StudentComponent implements OnInit {

  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // ✅ Separate method (good practice)
  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }
}
