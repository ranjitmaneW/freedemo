import { Component } from '@angular/core';
import { AdmissionService } from '../../core/services/admission.service';
import { StudentService } from '../../core/services/student.service';

@Component({
  selector: 'app-admission',
  templateUrl: './admission.component.html',
    styleUrls: ['./admission.component.css'] // 🔥 REQUIRED

})
export class AdmissionComponent {

  admissionForm: any = {
    leadId: '',
    name: '',
    course: '',
    finalFees: 50000,
    discountApproved: false
  };

  constructor(
    private admissionService: AdmissionService,
    private studentService: StudentService
  ) {}

  admit() {

    // ✅ Step 1: Lead → Admission (returns full admission object)
    const admission = this.admissionService.admitStudent(this.admissionForm);

    // ✅ Step 2: Admission → Student (MASTER entity)
    this.studentService.addStudent(admission);

    alert('Student admitted successfully');

    // Reset form
    this.admissionForm = {
      leadId: '',
      name: '',
      course: '',
      finalFees: 50000,
      discountApproved: false
    };
  }
}
