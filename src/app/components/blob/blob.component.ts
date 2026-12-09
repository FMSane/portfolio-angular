import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-blob',
  standalone: true,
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
        <!-- Blob original espejado horizontalmente respecto al centro del viewBox (x = -15) -->
        <path
          [attr.id]="pathId"
          transform="translate(-15, 2.5) scale(1.1) translate(9, 9) translate(15, -2.5) translate(-30, 0) scale(-1, 1)"
          d="M32.1,-43.9C41.5,-30.4,48.9,-20.2,52,-8.3C55.1,3.5,53.9,17,49.8,33.1C45.7,49.1,38.6,67.9,26.4,72.2C14.1,76.5,-3.2,66.5,-22.9,60.4C-42.5,54.3,-64.4,52.1,-76.1,40C-87.8,27.9,-89.3,5.9,-81,-9.6C-72.7,-25.1,-54.5,-34.2,-39.4,-46.7C-24.2,-59.1,-12.1,-74.9,-0.4,-74.5C11.4,-74,22.7,-57.3,32.1,-43.9Z"
        />

        <mask [attr.id]="maskId">
          <!-- Zona superior libre para que sobresalga la cabeza -->
          <rect x="-150" y="-200" width="300" height="200" fill="white" />
          <!-- Zona inferior recortada con la forma exacta del blob espejado -->
          <use [attr.href]="'#' + pathId" fill="white" />
        </mask>
      </defs>

      <!-- Fondo del blob -->
      <use [attr.href]="'#' + pathId" fill="currentColor" />

      @if (imageUrl) {
        <image
          [attr.href]="imageUrl"
          x="-83"
          y="-112"
          width="162"
          height="216"
          preserveAspectRatio="xMidYMax slice"
          [attr.mask]="'url(#' + maskId + ')'"
        />
      }
    </svg>
  `
})
export class BlobComponent {
  @Input() size: string | number = '100';
  @Input() colorClass: string = 'text-primary-middle';
  @Input() imageUrl?: string;

  private readonly uid = Math.random().toString(36).slice(2, 8);
  readonly pathId = `blob-path-${this.uid}`;
  readonly maskId = `protruding-mask-${this.uid}`;
}