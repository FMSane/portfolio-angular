// src/app/app.config.server.ts
import { mergeApplicationConfig, ApplicationConfig, inject } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config';
import { USER_LANG, USER_THEME, USER_MODE } from './tokens/app.tokens';
import { REQUEST } from './tokens/express.tokens';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // 1. DETECCIÓN DE IDIOMA (Server-Side)
    {
      provide: USER_LANG,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });

        // A) Si el usuario ya eligió un idioma antes, leemos la cookie
        if (req?.headers?.cookie) {
          const match = req.headers.cookie.match(/(?:^| )user-lang=([^;]+)/);
          if (match && (match[1] === 'es' || match[1] === 'en')) {
            return match[1];
          }
        }

        // B) Si es su primera vez, detectamos el país/idioma de su navegador
        if (req?.headers?.['accept-language']) {
          const acceptLang = req.headers['accept-language'].toLowerCase();
          // Si su idioma principal es español (es, es-AR, es-ES, etc)
          if (acceptLang.startsWith('es')) return 'es';
        }

        // C) Por defecto para el resto del mundo
        return 'en';
      },
    },
    // 2. TEMA (Color)
    {
      provide: USER_THEME,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });
        if (req?.headers?.cookie) {
          const match = req.headers.cookie.match(/(?:^| )user-theme=([^;]+)/);
          if (match) return match[1];
        }
        return 'purple';
      },
    },
    // 3. MODO (Light/Dark)
    {
      provide: USER_MODE,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });
        if (req?.headers?.cookie) {
          const match = req.headers.cookie.match(/(?:^| )user-mode=([^;]+)/);
          if (match) return match[1];
        }
        return 'light';
      },
    }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);