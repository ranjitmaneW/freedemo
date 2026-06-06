import { Component, OnInit } from '@angular/core';
import { LeadService } from '../../core/services/lead.service';

@Component({
  selector: 'app-lead',
  templateUrl: './lead.component.html'
})
export class LeadComponent implements OnInit {

  leads: any[] = [];

  constructor(private leadService: LeadService) {}

  ngOnInit(): void {
    this.leads = this.leadService.getLeads();
  }
}
