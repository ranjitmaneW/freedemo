import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HeaderComponent } from './shared/header/header.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { InquiryComponent } from './modules/inquiry/inquiry.component';
import { LeadComponent } from './modules/lead/lead.component';
import { FollowupComponent } from './modules/followup/followup.component';
import { AdmissionComponent } from './modules/admission/admission.component';
import { StudentComponent } from './modules/student/student.component';
import { StudentProfileComponent } from './modules/student-profile/student-profile.component';
import { HomeComponent } from './modules/home/home.component';
import { CoursesComponent } from './modules/courses/courses.component';
import { ContactComponent } from './modules/contact/contact.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { PublicHeaderComponent } from './shared/public-header/public-header.component';
import { PlacedStudentsComponent } from './modules/placed-students/placed-students.component';


@NgModule({
  declarations: [
  AppComponent,
  HeaderComponent,
  SidebarComponent,
  FooterComponent,
  PublicHeaderComponent,

  HomeComponent,
  CoursesComponent,
  ContactComponent,
  DashboardComponent,

  InquiryComponent,
  LeadComponent,
  FollowupComponent,
  AdmissionComponent,
  StudentComponent,
  StudentProfileComponent,
  PlacedStudentsComponent
],



  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
