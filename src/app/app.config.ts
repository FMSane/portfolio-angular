// src/app/app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { USER_LANG, USER_THEME, USER_MODE } from './tokens/app.tokens';

// Corregimos la firma para aceptar string o null, y retornamos el defaultValue
function getCookie(name: string, defaultValue: string | null): string | null {
  if (typeof document === 'undefined') return defaultValue;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : defaultValue;
}

// Función inteligente para determinar el idioma en el navegador
function getDefaultLang(): 'es' | 'en' {
  const cookieLang = getCookie('user-lang', null);
  if (cookieLang === 'es' || cookieLang === 'en') return cookieLang;

  // Detectar idioma del sistema operativo / navegador del usuario
  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
  }

  return 'en'; // Fallback mundial
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding(), withViewTransitions({ skipInitialTransition: true })),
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
      useFactory: () => (getCookie('user-mode', 'light') || 'light') as 'light' | 'dark'
    }
  ]
};