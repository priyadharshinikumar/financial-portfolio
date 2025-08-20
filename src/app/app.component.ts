import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h1>📊 Financial Portfolio Management</h1>
    <nav>
      <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a> |
      <a routerLink="/investments" routerLinkActive="active">Investments</a>
    </nav>
    <hr />
    <router-outlet></router-outlet>
  `,
  styles: [`
    nav a {
      margin-right: 10px;
      text-decoration: none;
    }
    nav a.active {
      font-weight: bold;
      color: green;
    }
  `]
})
export class AppComponent {}
