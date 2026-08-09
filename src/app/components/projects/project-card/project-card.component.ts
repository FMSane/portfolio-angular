// src/app/components/projects/project-card/project-card.component.ts
import { Component, Input, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Project } from '../../../models/project.model';
import { LanguageService } from '../../../services/language.service';

@Component({
    selector: 'app-project-card',
    standalone: true,
    imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule],
    template: `
    <div class="group bg-surface rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-ink-lighter flex flex-col h-full min-h-[480px] w-full relative">
      
      <div class="relative overflow-hidden aspect-video bg-background-secondary" 
           (mouseenter)="onMouseEnter()" 
           (mouseleave)="onMouseLeave()"
           (mousemove)="onMouseMove($event)">
           
         <img
            [attr.src]="project.images[currentImgIndex()]"
            class="w-full h-full object-cover cursor-pointer"
            [style.transform]="isZoomed() ? 'scale(2.5)' : 'scale(1)'"
            [style.transform-origin]="transformOrigin()"
            [style.transition]="isZoomed() ? 'transform 0.1s ease-out' : 'transform 0.3s ease-out'"
            [routerLink]="['/projects', project.id]"
         >
         
         @if (project.images.length > 1 && showControls()) {
           <button (click)="prevImage($event)" class="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-1 transition-colors z-20">
             <mat-icon fontSet="material-symbols-outlined" class="scale-75">chevron_left</mat-icon>
           </button>
           <button (click)="nextImage($event)" class="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-1 transition-colors z-20">
             <mat-icon fontSet="material-symbols-outlined" class="scale-75">chevron_right</mat-icon>
           </button>
           
           <div class="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
             @for (img of project.images; track $index) {
               <div class="w-2 h-2 rounded-full transition-colors" [ngClass]="currentImgIndex() === $index ? 'bg-white' : 'bg-white/40'"></div>
             }
           </div>
         }
      </div>

      <div class="p-5 flex flex-col flex-grow relative">
        
        @if (project.status === 'development') {
          <div class="inline-block self-start mb-3 bg-primary-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            [{{ lang.dict().projects.statusInDev }}]
          </div>
        }

        <h3 class="text-xl font-bold text-ink-dark mb-3 group-hover:text-primary-primary transition-colors cursor-pointer" [routerLink]="['/projects', project.id]">
          {{ project.title[lang.currentLang()] }}
        </h3>
        
        <p class="text-ink-middle text-sm mb-4 flex-grow leading-relaxed">
          {{ project.shortDescription[lang.currentLang()] }}
        </p>

        <div class="flex gap-2 mb-5 flex-wrap">
          @for (t of project.techStack; track t) {
            <span class="text-[10px] uppercase font-bold px-2 py-1 rounded bg-primary-primary/10 text-primary-primary">
              {{ t }}
            </span>
          }
        </div>

        <button mat-flat-button class="!bg-primary-primary !text-white w-full !rounded-lg" [routerLink]="['/projects', project.id]">
          {{ lang.dict().projects.viewMore }}
        </button>
      </div>
    </div>
  `
})
export class ProjectCardComponent {
    @Input({ required: true }) project!: Project;
    lang = inject(LanguageService);
    currentImgIndex = signal(0);
    showControls = signal(false);
    isZoomed = signal(false);
    transformOrigin = signal('center center');

    onMouseEnter() { this.showControls.set(true); this.isZoomed.set(true); }
    onMouseLeave() { this.showControls.set(false); this.isZoomed.set(false); this.transformOrigin.set('center center'); }
    onMouseMove(event: MouseEvent) {
        const el = event.currentTarget as HTMLElement;
        const rect = el.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        this.transformOrigin.set(`${x}% ${y}%`);
    }
    nextImage(event: Event) { event.stopPropagation(); this.currentImgIndex.update(i => (i + 1) % this.project.images.length); }
    prevImage(event: Event) { event.stopPropagation(); this.currentImgIndex.update(i => (i - 1 + this.project.images.length) % this.project.images.length); }
}