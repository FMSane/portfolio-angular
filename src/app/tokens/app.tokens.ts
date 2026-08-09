// src/app/tokens/app.tokens.ts
import { InjectionToken } from '@angular/core';

export const USER_LANG = new InjectionToken<'es' | 'en'>('USER_LANG');
export const USER_THEME = new InjectionToken<string>('USER_THEME'); // Ej: 'purple'
export const USER_MODE = new InjectionToken<'light' | 'dark'>('USER_MODE');