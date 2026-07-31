import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    // Check local storage for existing session
    const savedUser = localStorage.getItem('hmis_user');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string): boolean {
    // Mock authentication
    if (email && password.length >= 6) {
      const mockUser: User = {
        name: email.split('@')[0].replace('.', ' '),
        email: email,
        role: 'Administrator'
      };
      localStorage.setItem('hmis_user', JSON.stringify(mockUser));
      this.currentUserSubject.next(mockUser);
      return true;
    }
    return false;
  }

  signup(name: string, email: string, password: string): boolean {
    if (name && email && password.length >= 6) {
      const mockUser: User = {
        name: name,
        email: email,
        role: 'Administrator'
      };
      localStorage.setItem('hmis_user', JSON.stringify(mockUser));
      this.currentUserSubject.next(mockUser);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('hmis_user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/welcome']);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }
}
