import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './modules/home/home.component';
import { CoursesComponent } from './modules/courses/courses.component';
import { ContactComponent } from './modules/contact/contact.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';

import { InquiryComponent } from './modules/inquiry/inquiry.component';
import { LeadComponent } from './modules/lead/lead.component';
import { FollowupComponent } from './modules/followup/followup.component';
import { AdmissionComponent } from './modules/admission/admission.component';
import { StudentComponent } from './modules/student/student.component';
import { StudentProfileComponent } from './modules/student-profile/student-profile.component';
import { PlacedStudentsComponent } from './modules/placed-students/placed-students.component';



  const routes: Routes = [

  // 🌐 PUBLIC WEBSITE
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'placed-students', component: PlacedStudentsComponent },

  // 🔐 CRM MODULE
  { path: 'dashboard', component: DashboardComponent },
  { path: 'inquiry', component: InquiryComponent },
  { path: 'lead', component: LeadComponent },
  { path: 'followup', component: FollowupComponent },
  { path: 'admission', component: AdmissionComponent },
  { path: 'student', component: StudentComponent },
  { path: 'student-profile', component: StudentProfileComponent }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
