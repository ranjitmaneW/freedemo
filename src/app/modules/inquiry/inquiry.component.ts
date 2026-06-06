import { Component, EventEmitter, Output } from '@angular/core';
import { InquiryService } from '../../core/services/inquiry.service';
import { LeadService } from '../../core/services/lead.service';

@Component({
  selector: 'app-inquiry',
  templateUrl: './inquiry.component.html',
  styleUrls: ['./inquiry.component.css']
})
export class InquiryComponent {

  @Output() inquiryCreated = new EventEmitter<void>(); // 🔥 ADD THIS

  inquiryForm = {
    name: '',
    course: '',
    source: 'Website',
    phone: ''
  };

  generatedLeadId: string | null = null;

  constructor(
    private inquiryService: InquiryService,
    private leadService: LeadService
  ) {}

  submit() {
    const inquiry = this.inquiryService.addInquiry(this.inquiryForm);
    const lead = this.leadService.convertToLead(inquiry);

    this.generatedLeadId = lead.leadId;

    // 🔥 NOTIFY DASHBOARD
    this.inquiryCreated.emit();

    // reset
    this.inquiryForm = {
      name: '',
      course: '',
      source: 'Website',
      phone: ''
    };
  }
}
