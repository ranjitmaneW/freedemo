import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor(public router: Router) {}

  isCrmRoute(): boolean {
    return (
      this.router.url.startsWith('/dashboard') ||
      this.router.url.startsWith('/inquiry') ||
      this.router.url.startsWith('/lead') ||
      this.router.url.startsWith('/followup') ||
      this.router.url.startsWith('/admission') ||
      this.router.url.startsWith('/student')
    );
  }

  isPublicRoute(): boolean {
    return !this.isCrmRoute();
  }
}
