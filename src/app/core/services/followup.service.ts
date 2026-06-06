import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FollowupService {

  private followups: any[] = [];

  addFollowup(data: any) {
    const followup = {
      followupId: 'FU-' + Date.now(),
      leadId: data.leadId,
      mode: data.mode,               // Call / WhatsApp / Email
      remarks: data.remarks,
      status: data.status,           // Interested / Demo Scheduled
      conversionProbability: data.probability,
      followupDate: new Date()
    };
    this.followups.push(followup);
    return followup;
  }

  getFollowupsByLead(leadId: string) {
    return this.followups.filter(f => f.leadId === leadId);
  }

  getFollowups() {
    return this.followups;
  }
}
