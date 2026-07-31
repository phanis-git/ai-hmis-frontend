import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements OnInit {
  showAuthModal = false;
  authMode: 'login' | 'signup' = 'login';

  // Form fields
  name = '';
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }

  openAuth(mode: 'login' | 'signup') {
    this.authMode = mode;
    this.showAuthModal = true;
    this.errorMessage = '';
  }

  closeAuth() {
    this.showAuthModal = false;
    this.name = '';
    this.email = '';
    this.password = '';
    this.errorMessage = '';
  }

  submitAuth() {
    this.errorMessage = '';
    if (this.authMode === 'login') {
      const success = this.authService.login(this.email, this.password);
      if (success) {
        this.closeAuth();
        this.router.navigate(['/']);
      } else {
        this.errorMessage = 'Invalid email or password (min 6 characters).';
      }
    } else {
      const success = this.authService.signup(this.name, this.email, this.password);
      if (success) {
        this.closeAuth();
        this.router.navigate(['/']);
      } else {
        this.errorMessage = 'Please fill all fields correctly (password min 6 characters).';
      }
    }
  }
}
