// src/app/components/projects/projects-list/projects-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../../services/projects.service';
import { LanguageService } from '../../../services/language.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  selector: 'app-projects-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, ProjectCardComponent],
  template: `
    <div class="container mx-auto px-6 md:px-12 py-12 max-w-7xl">
      
      <h2 class="text-4xl font-bold text-primary-primary mb-8">{{ lang.dict().projects.title }}</h2>

      <div class="mb-12">
        <p class="text-ink-middle dark:text-gray-400 mb-4 text-xs font-bold uppercase tracking-widest opacity-70">
          {{ lang.dict().projects.filterBy }}
        </p>
        <div class="flex flex-wrap gap-4">
          @for (tech of projectsService.technologies(); track tech.id) {
            <button 
              (click)="projectsService.toggleFilter(tech.id)"
              class="group flex flex-col items-center gap-2 transition-all duration-300 focus:outline-none"
            >
              <div class="w-10 h-10 p-2 rounded-lg bg-background-secondary duration-300 border border-transparent group-hover:border-primary-tertiary shadow-sm flex items-center justify-center grayscale group-hover:grayscale-0 text-ink-light group-hover:text-primary-primary transition-colors"
                   [class.!grayscale-0]="projectsService.activeFilters().includes(tech.id)"
                   [class.ring-2]="projectsService.activeFilters().includes(tech.id)"
                   [class.ring-primary-primary]="projectsService.activeFilters().includes(tech.id)"
              >
                @if (failedImages().has(tech.id)) {
                  <mat-icon fontSet="material-symbols-outlined">code</mat-icon>
                } @else {
                  <img [attr.src]="tech.icon" [alt]="tech.name" class="max-w-full max-h-full object-contain" (error)="onImageError(tech.id)">
                }
              </div>
              
              <span class="text-[10px] font-bold uppercase tracking-wide text-ink-light dark:text-gray-400 group-hover:text-primary-secondary transition-colors text-center"
                    [class.!text-primary-primary]="projectsService.activeFilters().includes(tech.id)">
                {{ tech.name }}
              </span>
            </button>
          }
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        @for (project of projectsService.filteredProjects(); track project.id) {
          <app-project-card [project]="project"></app-project-card>
        } @empty {
          <div class="col-span-full flex flex-col items-center justify-center py-20 text-ink-light dark:text-gray-500">
             <mat-icon class="!w-12 !h-12 !text-4xl mb-2">search_off</mat-icon>
             <p>No projects found matching filters.</p>
          </div>
        }
      </div>

    </div>
  `
})
export class ProjectsListComponent {
  projectsService = inject(ProjectsService);
  lang = inject(LanguageService);
  failedImages = signal<Set<string>>(new Set());

  onImageError(techId: string) {
    this.failedImages.update(set => {
      const newSet = new Set(set);
      newSet.add(techId);
      return newSet;
    });
  }
}