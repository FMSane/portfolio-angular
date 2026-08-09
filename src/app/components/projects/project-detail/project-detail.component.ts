// src/app/components/projects/project-detail/project-detail.component.ts
import { Component, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../../services/projects.service';
import { LanguageService } from '../../../services/language.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, MatButtonModule],
  template: `
    @if (project) {
      <div class="container mx-auto px-6 py-10 max-w-4xl">
        
        <a routerLink="/" class="inline-flex items-center gap-2 text-primary-primary mb-6 hover:underline">
          <mat-icon fontSet="material-symbols-outlined">arrow_back</mat-icon>
          {{ lang.dict().projects.backToHome }}
        </a>

        <h1 class="text-4xl md:text-5xl font-bold text-ink-dark mb-6">{{ project.title[lang.currentLang()] }}</h1>

        <div class="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mb-10 bg-background-secondary relative group"
             (mouseenter)="showArrows.set(true)" 
             (mouseleave)="showArrows.set(false)">
          
          <img
            [attr.src]="project.images[currentImgIndex()]"
            class="w-full h-full object-cover transition-all duration-500"
            [style.view-transition-name]="'project-image-' + id()"
          >

          @if (project.images.length > 1 && showArrows()) {
            <button (click)="prevImage()" class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-20">
              <mat-icon fontSet="material-symbols-outlined" class="scale-110">chevron_left</mat-icon>
            </button>
            <button (click)="nextImage()" class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-20">
              <mat-icon fontSet="material-symbols-outlined" class="scale-110">chevron_right</mat-icon>
            </button>
            
            <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              @for (img of project.images; track $index) {
                <div class="w-3 h-3 rounded-full transition-colors cursor-pointer" 
                     [ngClass]="currentImgIndex() === $index ? 'bg-primary-primary' : 'bg-white/50'"
                     (click)="currentImgIndex.set($index)">
                </div>
              }
            </div>
          }
        </div>

        <div class="grid md:grid-cols-3 gap-10">
          <div class="md:col-span-2">
            <h2 class="text-2xl font-bold text-ink-dark mb-4">{{ lang.dict().projects.aboutProject }}</h2>
            <div class="prose prose-lg text-ink-middle">
              {{ project.fullDescription[lang.currentLang()] }}
            </div>
          </div>

          <div class="flex flex-col gap-6">
            
            <div class="p-6 bg-surface rounded-2xl shadow-sm border border-ink-lighter">
              <h3 class="font-bold text-ink-dark mb-4">{{ lang.dict().projects.technologies }}</h3>
              <div class="flex flex-wrap gap-3">
                @for (techId of project.techStack; track techId) {
                  <span class="px-3 py-1 rounded-full bg-primary-primary/10 text-primary-primary font-medium text-sm">
                    {{ techId }}
                  </span>
                }
              </div>
            </div>

            <div class="flex flex-col gap-3">
               @if (project.liveUrl) {
                 <a [href]="project.liveUrl" target="_blank" mat-flat-button class="!bg-primary-primary !text-white !h-12 !text-lg">
                   {{ lang.dict().projects.live }}
                   <mat-icon class="ml-2">open_in_new</mat-icon>
                 </a>
               }
               
               @if (project.repoUrl) {
                 <a [href]="project.repoUrl" target="_blank" mat-stroked-button class="!border-primary-primary !text-primary-primary !h-12 !text-lg">
                   {{ lang.dict().projects.code }}
                   <mat-icon class="ml-2">code</mat-icon>
                 </a>
               }
            </div>

          </div>
        </div>

      </div>
    } @else {
      <div class="text-center py-20 text-ink-middle">{{ lang.dict().projects.notFound }}</div>
    }
  `
})
export class ProjectDetailComponent {
  projectsService = inject(ProjectsService);
  lang = inject(LanguageService);
  id = input.required<string>();
  currentImgIndex = signal(0);
  showArrows = signal(false);

  get project() { return this.projectsService.getProjectById(this.id()); }
  nextImage() { if (this.project) this.currentImgIndex.update(i => (i + 1) % this.project!.images.length); }
  prevImage() { if (this.project) this.currentImgIndex.update(i => (i - 1 + this.project!.images.length) % this.project!.images.length); }
}