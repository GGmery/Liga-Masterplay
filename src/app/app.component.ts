import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Initialize the app - load user session if exists
    this.initializeApp();
  }

  private initializeApp(): void {
    // AuthGuard will handle redirects for protected routes
    // This just ensures user data is loaded if a session exists
    this.authService.loadUserSession();
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
