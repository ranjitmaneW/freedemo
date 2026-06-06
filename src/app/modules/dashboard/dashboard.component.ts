import { Component, OnInit } from '@angular/core';
import { InquiryService } from '../../core/services/inquiry.service';
import { LeadService } from '../../core/services/lead.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalInquiries = 0;
  totalLeads = 0;
  totalAdmissions = 0;

  constructor(
    private inquiryService: InquiryService,
    private leadService: LeadService
  ) {}

  ngOnInit(): void {
    this.refreshStats();
  }

  refreshStats() {
    this.totalInquiries = this.inquiryService.getInquiries().length;
    this.totalLeads = this.leadService.getLeads().length;
    this.totalAdmissions = 0; // future
  }
}
