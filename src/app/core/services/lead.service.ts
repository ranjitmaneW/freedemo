import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LeadService {

  private leads: any[] = [];

  // ✅ Inquiry → Lead conversion
  convertToLead(inquiry: any) {
    const lead = {
      leadId: 'LEAD-' + inquiry.inquiryId, // AUTO GENERATED
      inquiryId: inquiry.inquiryId,
      name: inquiry.name,
      course: inquiry.course,
      source: inquiry.source,
      score: 'Warm',          // Default score
      status: 'Open',
      counselor: 'Counselor-1',
      createdDate: new Date()
    };

    this.leads.push(lead);
    return lead;
  }

  // ✅ UPDATE LEAD SCORE (Hot / Warm / Cold)
  updateLeadScore(
    leadId: string,
    score: 'Hot' | 'Warm' | 'Cold'
  ): void {
    const lead = this.leads.find(l => l.leadId === leadId);
    if (lead) {
      lead.score = score;
    }
  }

  // ✅ Get all leads
  getLeads() {
    return this.leads;
  }
}
