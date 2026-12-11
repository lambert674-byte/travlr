import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Authentication } from './services/authentication';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('Travlr Getaways');

  protected auth = inject(Authentication);
  private router = inject(Router);

  // Log out the current user
  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}