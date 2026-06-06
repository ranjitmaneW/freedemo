import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdmissionService {

  private admissions: any[] = [];

  admitStudent(lead: any) {
    const admission = {
      admissionId: 'ADM-' + Date.now(),
      leadId: lead.leadId,
      name: lead.name,
      course: lead.course,
      documentsVerified: true,
      discountApproved: false,
      finalFees: 50000,
      status: 'Confirmed',
      admissionDate: new Date()
    };
    this.admissions.push(admission);
    return admission;
  }

  getAdmissions() {
    return this.admissions;
  }
}
