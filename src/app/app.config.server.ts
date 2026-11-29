import { mergeApplicationConfig, ApplicationConfig, inject, REQUEST } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideServerRoutesConfig } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { USER_LANG, USER_THEME, USER_MODE } from './tokens/app.tokens';

function getCookieFromRequest(req: Request | null, name: string): string | null {
  const cookieHeader = req?.headers.get('cookie');
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? match[1] : null;
}

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideServerRoutesConfig(serverRoutes),
    {
      provide: USER_LANG,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });

        const cookieLang = getCookieFromRequest(req, 'user-lang');
        if (cookieLang === 'es' || cookieLang === 'en') return cookieLang;

        const acceptLang = req?.headers.get('accept-language')?.toLowerCase();
        if (acceptLang?.startsWith('es')) return 'es';

        return 'en';
      },
    },
    {
      provide: USER_THEME,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });
        return getCookieFromRequest(req, 'user-theme') || 'purple';
      },
    },
    {
      provide: USER_MODE,
      useFactory: () => {
        const req = inject(REQUEST, { optional: true });

        const cookieMode = getCookieFromRequest(req, 'user-mode');
        if (cookieMode === 'light' || cookieMode === 'dark') return cookieMode;

        const chMode = req?.headers.get('sec-ch-prefers-color-scheme');
        if (chMode === 'dark' || chMode === 'light') return chMode;

        return 'light';
      },
    },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);