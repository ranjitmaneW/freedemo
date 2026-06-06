import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InquiryService {

  private inquiries: any[] = [];

  addInquiry(form: any) {
    const inquiry = {
      inquiryId: 'INQ-' + Date.now(),
      name: form.name,
      course: form.course,
      source: form.source,
      phone: form.phone || '',
      createdDate: new Date()
    };

    this.inquiries.push(inquiry);
    return inquiry; // ✅ IMPORTANT
  }

  getInquiries() {
    return this.inquiries;
  }
}
