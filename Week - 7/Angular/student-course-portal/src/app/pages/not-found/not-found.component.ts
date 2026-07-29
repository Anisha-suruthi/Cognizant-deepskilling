import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The requested route does not exist in the Student Course Portal.</p>
      <a routerLink="/" class="btn-home">Return to Home Dashboard</a>
    </div>
  `,
  styles: [`
    .not-found-container {
      text-align: center;
      padding: 5rem 1.5rem;
    }
    h1 { font-size: 5rem; color: #dc2626; margin: 0; }
    h2 { font-size: 2rem; color: #0f172a; margin-bottom: 1rem; }
    p { color: #64748b; margin-bottom: 2rem; }
    .btn-home {
      background: #2563eb; color: white; padding: 0.75rem 1.5rem; text-decoration: none; border-radius: 8px; font-weight: 600;
    }
  `]
})
export class NotFoundComponent {}
