// src/app/app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { USER_LANG, USER_THEME, USER_MODE } from './tokens/app.tokens';

function getCookie(name: string, defaultValue: string | null): string | null {
  if (typeof document === 'undefined') return defaultValue;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? match[1] : defaultValue;
}

function getDefaultLang(): 'es' | 'en' {
  const cookieLang = getCookie('user-lang', null);
  if (cookieLang === 'es' || cookieLang === 'en') return cookieLang;

  if (typeof navigator !== 'undefined') {
    const lang = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
    return lang.startsWith('es') ? 'es' : 'en';
  }

  return 'en';
}

function getDefaultMode(): 'light' | 'dark' {
  const cookieMode = getCookie('user-mode', null);
  if (cookieMode === 'light' || cookieMode === 'dark') return cookieMode;

  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  return 'light';
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    provideHttpClient(withFetch()),

    {
      provide: USER_LANG,
      useFactory: getDefaultLang
    },
    {
      provide: USER_THEME,
      useFactory: () => getCookie('user-theme', 'purple') || 'purple'
    },
    {
      provide: USER_MODE,
      useFactory: getDefaultMode
    },
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
      withViewTransitions({ skipInitialTransition: true })
    ),
  ]
};