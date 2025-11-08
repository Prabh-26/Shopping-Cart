import { Injectable, signal, computed } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme = signal<Theme>('light');
  theme$ = this.currentTheme.asReadonly();
  
  toggleLabel$ = computed(() => 
    this.currentTheme() === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'
  );

  constructor() {
    const savedTheme = localStorage.getItem('angular-theme') as Theme;
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      document.body.classList.add('light-theme');
    }
  }

  toggleTheme(): void {
    const newTheme: Theme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  private setTheme(theme: Theme): void {
    const oldTheme = this.currentTheme();
    
    this.currentTheme.set(theme);

    document.body.classList.remove(`${oldTheme}-theme`);
    document.body.classList.add(`${theme}-theme`);

    localStorage.setItem('angular-theme', theme);
  }
}