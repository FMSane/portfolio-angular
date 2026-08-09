import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-blob',
  imports: [CommonModule],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="-85 -75 140 155"
      xmlns="http://www.w3.org/2000/svg"
      [ngClass]="colorClass"
      class="inline-block overflow-visible"
    >
      <defs>
        <mask id="protruding-mask">
          <rect x="-150" y="-200" width="300" height="200" fill="white" />
          
          <path
            fill="white"
            style="transform: scale(1.1) translate(9px, 9px); transform-origin: center;"
            d="M32.1,-43.9C41.5,-30.4,48.9,-20.2,52,-8.3C55.1,3.5,53.9,17,49.8,33.1C45.7,49.1,38.6,67.9,26.4,72.2C14.1,76.5,-3.2,66.5,-22.9,60.4C-42.5,54.3,-64.4,52.1,-76.1,40C-87.8,27.9,-89.3,5.9,-81,-9.6C-72.7,-25.1,-54.5,-34.2,-39.4,-46.7C-24.2,-59.1,-12.1,-74.9,-0.4,-74.5C11.4,-74,22.7,-57.3,32.1,-43.9Z"
          />
        </mask>
      </defs>

      <path
        fill="currentColor"
        style="transform: scale(1.1) translate(9px, 9px); transform-origin: center;"
        d="M32.1,-43.9C41.5,-30.4,48.9,-20.2,52,-8.3C55.1,3.5,53.9,17,49.8,33.1C45.7,49.1,38.6,67.9,26.4,72.2C14.1,76.5,-3.2,66.5,-22.9,60.4C-42.5,54.3,-64.4,52.1,-76.1,40C-87.8,27.9,-89.3,5.9,-81,-9.6C-72.7,-25.1,-54.5,-34.2,-39.4,-46.7C-24.2,-59.1,-12.1,-74.9,-0.4,-74.5C11.4,-74,22.7,-57.3,32.1,-43.9Z"
      />

      @if (imageUrl) {
        <image
          [attr.href]="imageUrl"
          x="-75"
          y="-120"
          width="130"
          height="210"
          preserveAspectRatio="xMidYMax slice"
          mask="url(#protruding-mask)"
        />
      }
    </svg>
  `
})
export class BlobComponent {
  @Input() size: string | number = '100';
  @Input() colorClass: string = 'text-primary-middle';

  // Nuevo Input para recibir la ruta de tu foto PNG sin fondo
  @Input() imageUrl?: string;
}