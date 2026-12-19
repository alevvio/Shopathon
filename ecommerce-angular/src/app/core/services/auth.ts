import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, SignupRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = 'http://localhost:5454/auth';

  constructor(private http: HttpClient) {}

  signup(request: SignupRequest) {
    return this.http.post(
      `${this.apiUrl}/signup`,
      request
    );
  }

  login(request: LoginRequest) {
    return this.http.post(
      `${this.apiUrl}/signin`,
      request
    );
  }
}