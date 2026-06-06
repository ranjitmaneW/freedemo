import { Component, OnInit } from '@angular/core';
import { FollowupService } from '../../core/services/followup.service';
import { LeadService } from '../../core/services/lead.service';

@Component({
  selector: 'app-followup',
  templateUrl: './followup.component.html',
    styleUrls: ['./followup.component.css']   // 🔥 REQUIRED

})
export class FollowupComponent implements OnInit {

  leads: any[] = [];

  followupForm: any = {
    leadId: '',
    mode: 'Call',
    status: 'Interested',
    probability: 50,
    remarks: ''
  };

  constructor(
    private followupService: FollowupService,
    private leadService: LeadService
  ) {}

  ngOnInit(): void {
    // ✅ Load all leads for dropdown
    this.leads = this.leadService.getLeads();
  }

  save(): void {

    if (!this.followupForm.leadId) {
      alert('Please select Lead ID');
      return;
    }

    // ✅ 1. Save Follow-Up
    this.followupService.addFollowup({
      leadId: this.followupForm.leadId,
      mode: this.followupForm.mode,
      status: this.followupForm.status,
      probability: this.followupForm.probability,
      remarks: this.followupForm.remarks
    });

    // ✅ 2. AUTO UPDATE LEAD SCORE (CRM RULES)
    if (
      this.followupForm.status === 'Interested' ||
      this.followupForm.status === 'Demo Scheduled'
    ) {
      this.leadService.updateLeadScore(this.followupForm.leadId, 'Hot');
    } 
    else if (this.followupForm.status === 'Not Interested') {
      this.leadService.updateLeadScore(this.followupForm.leadId, 'Cold');
    }
    // else → Warm (default)

    alert('Follow-up saved & Lead score updated');

    // ✅ 3. Reset form
    this.followupForm = {
      leadId: '',
      mode: 'Call',
      status: 'Interested',
      probability: 50,
      remarks: ''
    };
  }
}
