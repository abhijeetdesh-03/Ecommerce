import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Loader {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private timeoutId: any = null;

  loading$ = this.loadingSubject.asObservable();

  show(): void {
    console.log('[Loader] show() called, current timeoutId:', this.timeoutId);
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.loadingSubject.next(true);

    // Auto hide after 5 seconds safety limit
    this.timeoutId = setTimeout(() => {
      console.warn('[Loader] safety auto-hide triggered (5s limit reached)');
      this.hide();
    }, 5000);
    console.log('[Loader] scheduled safety auto-hide, new timeoutId:', this.timeoutId);
  }

  hide(): void {
    console.log('[Loader] hide() called, clearing timeoutId:', this.timeoutId);
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.loadingSubject.next(false);
  }
}
