import { InjectionToken } from '@angular/core';

// Creamos un token simple. Usamos 'any' para no obligarte a instalar tipos de Express.
export const REQUEST = new InjectionToken<any>('REQUEST_TOKEN');