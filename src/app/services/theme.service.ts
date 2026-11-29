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

  private serverTheme = inject(USER_THEME, { optional: true });
  private serverMode = inject(USER_MODE, { optional: true });

  themes: Theme[] = [
    { id: 'purple', displayName: 'Purple', primary: '#634cb7' },
    { id: 'teal', displayName: 'Teal', primary: '#008080' },
    { id: 'green', displayName: 'Green', primary: '#388e3c' },
    { id: 'rose', displayName: 'Rose/Sunset', primary: '#d81b60' },
  ];

  private currentTheme = signal<string>(this.resolveInitialTheme());
  private currentMode = signal<ThemeMode>(this.resolveInitialMode());

  get theme() { return this.currentTheme.asReadonly(); }
  get mode() { return this.currentMode.asReadonly(); }

  constructor() {
    this.updateClasses(this.currentTheme(), this.currentMode());

    if (isPlatformBrowser(this.platformId)) {
      this.listenToSystemChanges();
    }
  }

  setTheme(themeId: string) {
    this.currentTheme.set(themeId);
    this.updateClasses(themeId, this.currentMode());
    this.saveCookie('user-theme', themeId);
  }

  toggleMode() {
    const nextMode: ThemeMode = this.currentMode() === 'light' ? 'dark' : 'light';
    this.currentMode.set(nextMode);
    this.updateClasses(this.currentTheme(), nextMode);
    this.saveCookie('user-mode', nextMode);
  }

  // Opcional: si alguna vez querés un botón "Usar tema del sistema"
  resetModeToSystem() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.document.cookie = 'user-mode=; path=/; max-age=0; SameSite=Lax';
    const systemMode = this.getSystemMode();
    this.currentMode.set(systemMode);
    this.updateClasses(this.currentTheme(), systemMode);
  }

  private resolveInitialTheme(): string {
    if (isPlatformBrowser(this.platformId)) {
      return this.getCookie('user-theme') || this.serverTheme || 'purple';
    }
    return this.serverTheme || 'purple';
  }

  private resolveInitialMode(): ThemeMode {
    if (isPlatformBrowser(this.platformId)) {
      const cookieMode = this.getCookie('user-mode');
      if (cookieMode === 'light' || cookieMode === 'dark') {
        return cookieMode;
      }
      return this.getSystemMode();
    }
    return this.serverMode ?? 'light';
  }

  private getSystemMode(): ThemeMode {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private listenToSystemChanges() {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', (event) => {
      // Solo sigue al SO si el usuario no eligió un modo manualmente
      if (!this.getCookie('user-mode')) {
        const nextMode: ThemeMode = event.matches ? 'dark' : 'light';
        this.currentMode.set(nextMode);
        this.updateClasses(this.currentTheme(), nextMode);
      }
    });
  }

  private updateClasses(theme: string, mode: ThemeMode) {
    const element = this.document.documentElement;
    const classesToRemove = Array.from(element.classList).filter(c =>
      c.startsWith('theme-') || c === 'light' || c === 'dark'
    );
    element.classList.remove(...classesToRemove);
    element.classList.add(`theme-${theme}`, mode);

    if (isPlatformBrowser(this.platformId)) {
      element.style.colorScheme = mode;
    }
  }

  private getCookie(name: string): string | null {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = this.document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]+)`));
    return match ? match[1] : null;
  }

  private saveCookie(name: string, value: string) {
    if (isPlatformBrowser(this.platformId)) {
      const year = 31536000;
      this.document.cookie = `${name}=${value}; path=/; max-age=${year}; SameSite=Lax`;
    }
  }
}