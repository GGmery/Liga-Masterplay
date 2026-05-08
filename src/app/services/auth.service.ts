import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Preferences } from '@capacitor/preferences';
import { User, AuthResponse } from '../models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private userSubject = new BehaviorSubject<User | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);

  public user$ = this.userSubject.asObservable();
  public token$ = this.tokenSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadStoredSession();
  }

  private async loadStoredSession(): Promise<void> {
    try {
      const result = await Preferences.get({ key: 'auth_token' });
      if (result.value) {
        this.tokenSubject.next(result.value);
        const userResult = await Preferences.get({ key: 'user' });
        if (userResult.value) {
          this.userSubject.next(JSON.parse(userResult.value));
        }
      }
    } catch (error) {
      console.error('Error loading session:', error);
    }
  }

  register(email: string, username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, {
      email,
      username,
      password
    });
  }

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, {
      username,
      password
    });
  }

  async saveSession(response: AuthResponse): Promise<void> {
    try {
      await Preferences.set({ key: 'auth_token', value: response.token });
      await Preferences.set({ key: 'user', value: JSON.stringify(response.user) });
      this.tokenSubject.next(response.token);
      this.userSubject.next(response.user);
    } catch (error) {
      console.error('Error saving session:', error);
    }
  }

  async logout(): Promise<void> {
    try {
      await Preferences.remove({ key: 'auth_token' });
      await Preferences.remove({ key: 'user' });
      this.tokenSubject.next(null);
      this.userSubject.next(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  getUser(): User | null {
    return this.userSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.tokenSubject.value;
  }

  loadUserSession(): void {
    // Session is loaded in constructor via loadStoredSession()
    // This is just a public method to ensure session is initialized
    this.loadStoredSession();
  }
}
