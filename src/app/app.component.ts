import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/header/header/header.component";
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {
  // ¡IMPORTANTE!
  // Al inyectarlo aquí, forzamos a que el constructor del ThemeService 
  // se ejecute en el servidor antes de que se genere el HTML.
  private themeService = inject(ThemeService);
}