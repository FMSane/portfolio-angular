// src/app/services/theme.service.ts
import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { USER_THEME, USER_MODE } from '../tokens/app.tokens';

export interface Theme {
  id: string;
  displayName: string;
  primary: string;
}

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);

  // --- CAMBIO DE SEGURIDAD ---
  // Usamos { optional: true } para que NO explote si el provider falla.
  // Usamos || 'valor' para tener un respaldo (fallback).
  private initialTheme = inject(USER_THEME, { optional: true }) || 'purple';
  private initialMode = inject(USER_MODE, { optional: true }) as ThemeMode || 'light';

  themes: Theme[] = [
    { id: 'purple', displayName: 'Purple', primary: '#634cb7' },
    { id: 'teal', displayName: 'Teal', primary: '#008080' },
    { id: 'green', displayName: 'Green', primary: '#388e3c' },
    { id: 'rose', displayName: 'Rose/Sunset', primary: '#d81b60' },
  ];

  private currentTheme = signal<string>(this.initialTheme);
  private currentMode = signal<ThemeMode>(this.initialMode);

  get theme() { return this.currentTheme.asReadonly(); }
  get mode() { return this.currentMode.asReadonly(); }

  constructor() {
    this.updateClasses(this.currentTheme(), this.currentMode());
  }

  setTheme(themeId: string) {
    this.currentTheme.set(themeId);
    this.update();
  }

  toggleMode() {
    this.currentMode.update(m => m === 'light' ? 'dark' : 'light');
    this.update();
  }

  private update() {
    const theme = this.currentTheme();
    const mode = this.currentMode();
    this.updateClasses(theme, mode);
    this.saveToCookie(theme, mode);
  }

  private updateClasses(theme: string, mode: string) {
    const element = this.document.documentElement;
    const classesToRemove = Array.from(element.classList).filter(c => 
      c.startsWith('theme-') || c === 'light' || c === 'dark'
    );
    element.classList.remove(...classesToRemove);
    element.classList.add(`theme-${theme}`, mode);
  }

  private saveToCookie(theme: string, mode: string) {
    if (isPlatformBrowser(this.platformId)) {
      const year = 31536000;
      document.cookie = `user-theme=${theme}; path=/; max-age=${year}; SameSite=Lax`;
      document.cookie = `user-mode=${mode}; path=/; max-age=${year}; SameSite=Lax`;
    }
  }
}