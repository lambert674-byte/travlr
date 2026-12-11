import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Authentication } from '../services/authentication';
import { LoginCredentials } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authentication = inject(Authentication);
  private router = inject(Router);

  credentials: LoginCredentials = {
    email: '',
    password: ''
  };

  formError = '';
  submitting = false;

  onSubmit(): void {
    this.formError = '';

    if (!this.credentials.email.trim() ||
        !this.credentials.password) {
      this.formError = 'Email and password are required.';
      return;
    }

    if (this.submitting) {
      return;
    }

    this.submitting = true;

    this.authentication.login({
      email: this.credentials.email.trim(),
      password: this.credentials.password
    }).subscribe({
      next: () => {
        this.submitting = false;
        this.credentials.password = '';
        this.router.navigateByUrl('/');
      },
      error: (error) => {
        this.submitting = false;
        this.formError =
          error.error?.message ||
          'Unable to log in. Please try again.';
      }
    });
  }
}