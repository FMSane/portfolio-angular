//button-1.component.ts
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-1',
  imports: [CommonModule],
  template: `
    <button class="px-4 py-2 rounded shadow-md font-medium"
        [ngClass]="variant">
      <ng-content></ng-content>
    </button>
  `,
  styles: ``,
})
export class Button1Component {
  /** Nombre de la variable CSS, por ejemplo '--color-primary' */
  @Input() variant = '';
  // @Input({ required: true }) colorVar!: string;

  // get cssVar() {
  //   return `var(${this.colorVar})`;
  // }

  // /** Busca la "on-color" correspondiente */
  // get onCssVar() {
  //   // Ej: --color-primary → --color-on-primary
  //   const base = this.colorVar.replace('--color-', '');
  //   return `var(--color-on-${base})`;
  // }
}
