import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Theme {
  isDarkMode = signal<boolean>(false);

  constructor() {
    // Only access localStorage in client-side environment
    if (typeof window !== 'undefined' && window.localStorage) {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark') {
        this.enableDarkTheme();
      } else {
        this.enableLightTheme();
      }
    }
  }

  enableDarkTheme() {
    document.body.classList.add('dark-theme');
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('theme', 'dark');
    }
    this.isDarkMode.set(true);
  }

  enableLightTheme() {
    document.body.classList.remove('dark-theme');
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('theme', 'light');
    }
    this.isDarkMode.set(false);
  }

  toggleTheme() {
    if (this.isDarkMode()) {
      this.enableLightTheme();
    } else {
      this.enableDarkTheme();
    }
  }
}
