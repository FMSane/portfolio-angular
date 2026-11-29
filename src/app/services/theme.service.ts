// src/app/services/theme.service.ts
import { Injectable, signal, inject, PLATFORM_ID, effect } from '@angular/core';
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
    if (isPlatformBrowser(this.platformId)) {
      effect(() => {
        // Leemos tu signal de tema actual (ajustá el nombre si tu signal se llama distinto, ej. currentTheme())
        this.currentTheme();

        // Esperamos un frame para que el DOM ya tenga aplicada la clase del nuevo tema
        requestAnimationFrame(() => this.syncFaviconColor());
      });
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

  private syncFaviconColor(): void {
    const probe = this.document.createElement('span');
    probe.className = 'bg-primary-primary';
    probe.style.display = 'none';
    this.document.body.appendChild(probe);

    const computedColor = getComputedStyle(probe).backgroundColor;
    probe.remove();

    const fill =
      computedColor && computedColor !== 'rgba(0, 0, 0, 0)' && computedColor !== 'transparent'
        ? computedColor
        : '#634cb7';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="14" fill="${fill}"/>
    <text x="32" y="45" text-anchor="middle" fill="#ffffff"
      font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
      font-size="36" font-weight="800" letter-spacing="-1.5">FM</text>
  </svg>`;

    let link = this.document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'icon';
      this.document.head.appendChild(link);
    }

    link.type = 'image/svg+xml';
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
}