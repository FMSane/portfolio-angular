// src/app/components/projects/project-card/project-card.component.ts
import { Component, Input, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Project } from '../../../models/project.model';
import { LanguageService } from '../../../services/language.service';
import { ProjectsService } from '../../../services/projects.service';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div
      class="group bg-surface rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border flex flex-col h-full min-h-[480px] w-full relative"
      [ngClass]="project.featured ? 'border-primary-primary/50 ring-1 ring-primary-primary/20' : 'border-ink-lighter'"
    >
      <div
        class="relative overflow-hidden bg-background-secondary"
        [ngClass]="project.featured ? 'aspect-video md:aspect-[21/9]' : 'aspect-video'"
        (mouseenter)="onMouseEnter()"
        (mouseleave)="onMouseLeave()"
        (mousemove)="onMouseMove($event)"
      >
        <img
          [attr.src]="project.images[currentImgIndex()]"
          [alt]="project.title[lang.currentLang()]"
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
        <div class="flex flex-wrap items-center gap-2 mb-3">
          @if (project.featured) {
            <span class="inline-flex items-center gap-1 bg-primary-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              <mat-icon fontSet="material-symbols-outlined" class="!text-[13px] !w-3.5 !h-3.5 leading-none">star</mat-icon>
              {{ lang.dict().projects.featuredBadge }}
            </span>
          }

          @if (project.status === 'production') {
            <span class="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              {{ lang.dict().projects.statusProd }}
            </span>
          } @else if (project.status === 'development') {
            <span class="inline-block bg-primary-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              [{{ lang.dict().projects.statusInDev }}]
            </span>
          }

          @if (project.isPrivateRepo) {
            <span class="inline-flex items-center gap-1 bg-background-secondary text-ink-middle border border-ink-lighter text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              <mat-icon fontSet="material-symbols-outlined" class="!text-[12px] !w-3 !h-3 leading-none">lock</mat-icon>
              {{ lang.dict().projects.privateCode }}
            </span>
          }
        </div>

        <h3
          class="text-xl font-bold text-ink-dark mb-3 group-hover:text-primary-primary transition-colors cursor-pointer"
          [routerLink]="['/projects', project.id]"
        >
          {{ project.title[lang.currentLang()] }}
        </h3>

        <p class="text-ink-middle text-sm mb-4 flex-grow leading-relaxed">
          {{ project.shortDescription[lang.currentLang()] }}
        </p>

        <div class="flex gap-2 mb-5 flex-wrap">
          @for (t of project.techStack; track t) {
            <span class="text-[10px] uppercase font-bold px-2 py-1 rounded bg-primary-primary/10 text-primary-primary">
              {{ projectsService.getTechName(t) }}
            </span>
          }
        </div>

        <div class="flex gap-2 mt-auto">
          <button
            mat-flat-button
            class="!bg-primary-primary !text-white flex-1 !rounded-lg"
            [routerLink]="['/projects', project.id]"
          >
            {{ project.isPrivateRepo ? lang.dict().projects.viewArchitecture : lang.dict().projects.viewMore }}
          </button>

          @if (project.featured && project.liveUrl) {
            <a
              [href]="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              mat-stroked-button
              class="!border-primary-primary !text-primary-primary !rounded-lg"
              [attr.aria-label]="lang.dict().projects.live"
            >
              <mat-icon fontSet="material-symbols-outlined" class="!m-0">open_in_new</mat-icon>
            </a>
          }
        </div>
      </div>
    </div>
  `
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  lang = inject(LanguageService);
  projectsService = inject(ProjectsService);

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