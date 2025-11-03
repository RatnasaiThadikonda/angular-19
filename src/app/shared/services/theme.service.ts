import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly THEME_KEY = 'theme';
  currentTheme: 'light' | 'dark' | 'system' = 'system';
  private mediaQuery: MediaQueryList | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initTheme();
    }
  }

  private initTheme() {
    const savedTheme = localStorage.getItem(this.THEME_KEY) as
      | 'light'
      | 'dark'
      | 'system'
      | null;

    this.setTheme(savedTheme || 'system');
  }

  setTheme(theme: 'light' | 'dark' | 'system') {
    if (!isPlatformBrowser(this.platformId)) return;

    this.currentTheme = theme;
    const html = document.documentElement;

    // Remove dark first
    html.classList.remove('dark');

    // Remove previous listener if exists
    if (this.mediaQuery) {
      this.mediaQuery.removeEventListener(
        'change',
        this.handleSystemThemeChange,
      );
      this.mediaQuery = null;
    }

    if (theme === 'dark') {
      html.classList.add('dark');
    } else if (theme === 'system') {
      this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      html.classList.toggle('dark', this.mediaQuery.matches);

      // Listen for system theme changes
      this.mediaQuery.addEventListener('change', this.handleSystemThemeChange);
    }

    localStorage.setItem(this.THEME_KEY, theme);
    console.log('🌗 Applied theme:', theme);
  }

  private handleSystemThemeChange = (event: MediaQueryListEvent) => {
    const html = document.documentElement;
    html.classList.toggle('dark', event.matches);
  };

  getTheme(): 'light' | 'dark' | 'system' {
    return this.currentTheme;
  }
}
