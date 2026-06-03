import { Component, signal, inject, computed } from '@angular/core';
import { Router, NavigationEnd, NavigationStart, NavigationCancel, NavigationError } from '@angular/router';
import '@dotlottie/player-component';
import { Loader as LoaderService } from './shared/services/loader/loader';
import { AuthService } from './shared/services/auth/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('E_commerce');
  
  private router = inject(Router);
  authService = inject(AuthService);
  private loaderService = inject(LoaderService);
  
  isAuthPage = signal(false);

  constructor() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects || event.url || '';
        this.isAuthPage.set(url.split('?')[0] === '/auth');
      }
    });
  }
}
