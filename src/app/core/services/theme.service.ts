import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ColorTheme, THEME_COLORS, ThemeColors } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme = signal<ColorTheme>('blue');
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = this.currentTheme.asReadonly();

  constructor() {
    if (this.isBrowser) {
      this.loadThemeFromStorage();
      this.applyTheme(this.currentTheme());
    }
  }

  setTheme(theme: ColorTheme): void {
    this.currentTheme.set(theme);
    this.applyTheme(theme);
    this.saveThemeToStorage(theme);
  }

  getThemeColors(theme?: ColorTheme): ThemeColors {
    const selectedTheme = theme || this.currentTheme();
    return THEME_COLORS[selectedTheme];
  }

  getAvailableThemes(): ColorTheme[] {
    return Object.keys(THEME_COLORS) as ColorTheme[];
  }

  private applyTheme(theme: ColorTheme): void {
    if (!this.isBrowser) return;
    const colors = THEME_COLORS[theme];
    const root = document.documentElement;

    root.style.setProperty('--theme-primary', colors.primary);
    root.style.setProperty('--theme-secondary', colors.secondary);
    root.style.setProperty('--theme-accent', colors.accent);
    root.style.setProperty('--theme-text', colors.text);
    root.style.setProperty('--theme-background', colors.background);

    document.body.classList.remove(
      'theme-blue',
      'theme-purple',
      'theme-green',
      'theme-orange',
      'theme-red'
    );
    document.body.classList.add(`theme-${theme}`);
  }

  private saveThemeToStorage(theme: ColorTheme): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem('resume_builder_theme', theme);
    } catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  }

  private loadThemeFromStorage(): void {
    if (!this.isBrowser) return;
    try {
      const savedTheme = localStorage.getItem('resume_builder_theme') as ColorTheme;
      if (savedTheme && this.isValidTheme(savedTheme)) {
        this.currentTheme.set(savedTheme);
      }
    } catch (error) {
      console.error('Error loading theme from localStorage:', error);
    }
  }

  private isValidTheme(theme: string): theme is ColorTheme {
    return ['blue', 'purple', 'green', 'orange', 'red'].includes(theme);
  }

  getThemeDisplayName(theme: ColorTheme): string {
    const names: Record<ColorTheme, string> = {
      blue: 'Ocean Blue',
      purple: 'Royal Purple',
      green: 'Fresh Green',
      orange: 'Sunset Orange',
      red: 'Bold Red'
    };
    return names[theme];
  }

  toggleDarkMode(): void {
    if (!this.isBrowser) return;
    document.body.classList.toggle('dark-mode');
  }
}
