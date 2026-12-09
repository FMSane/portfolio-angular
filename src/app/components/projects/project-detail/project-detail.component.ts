// src/app/components/projects/project-detail/project-detail.component.ts
import { Component, effect, inject, input, signal } from '@angular/core';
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
      <div class="container mx-auto px-6 py-10 max-w-5xl">

        <a routerLink="/" fragment="projects" class="inline-flex items-center gap-2 text-primary-primary mb-6 hover:underline">
          <mat-icon fontSet="material-symbols-outlined">arrow_back</mat-icon>
          {{ lang.dict().projects.backToHome }}
        </a>

        <div class="flex flex-wrap items-center gap-2.5 mb-3">
          @if (project.featured) {
            <span class="inline-flex items-center gap-1 bg-primary-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <mat-icon fontSet="material-symbols-outlined" class="!text-sm !w-3.5 !h-3.5 leading-none">star</mat-icon>
              {{ lang.dict().projects.featuredBadge }}
            </span>
          }

          @if (project.status === 'production') {
            <span class="inline-flex items-center gap-1.5 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              {{ lang.dict().projects.statusProd }}
            </span>
          } @else if (project.status === 'development') {
            <span class="inline-block bg-primary-primary/15 text-primary-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {{ lang.dict().projects.statusInDev }}
            </span>
          }
        </div>

        <h1 class="text-4xl md:text-5xl font-bold text-ink-dark mb-6">
          {{ project.title[lang.currentLang()] }}
        </h1>

        <div class="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mb-12 bg-background-secondary relative group"
             (mouseenter)="showArrows.set(true)"
             (mouseleave)="showArrows.set(false)">

          <img
            [attr.src]="project.images[currentImgIndex()]"
            [alt]="project.title[lang.currentLang()]"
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

        <!-- Grilla principal: 2/3 contenido narrativo + 1/3 barra lateral -->
        <div class="grid md:grid-cols-3 gap-10 items-start">
          <div class="md:col-span-2 flex flex-col gap-10">

            <section>
              <h2 class="text-2xl font-bold text-ink-dark mb-4">{{ lang.dict().projects.aboutProject }}</h2>
              <div class="space-y-4 text-ink-middle text-base md:text-lg leading-relaxed">
                @for (paragraph of getParagraphs(project.fullDescription[lang.currentLang()]); track $index) {
                  <p>{{ paragraph }}</p>
                }
              </div>
            </section>

            @if (project.highlights?.length) {
              <section>
                <h2 class="text-2xl font-bold text-ink-dark mb-5">{{ lang.dict().projects.highlightsTitle }}</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  @for (item of project.highlights; track $index) {
                    <div class="p-5 rounded-2xl bg-surface border border-ink-lighter hover:border-primary-primary/40 transition-colors shadow-sm">
                      <div class="w-10 h-10 rounded-xl bg-primary-primary/10 text-primary-primary flex items-center justify-center mb-3">
                        <mat-icon fontSet="material-symbols-outlined">{{ item.icon }}</mat-icon>
                      </div>
                      <h3 class="font-bold text-ink-dark text-base mb-1.5">
                        {{ item.title[lang.currentLang()] }}
                      </h3>
                      <p class="text-sm text-ink-middle leading-relaxed">
                        {{ item.description[lang.currentLang()] }}
                      </p>
                    </div>
                  }
                </div>
              </section>
            }

            @if (project.businessFlows?.length) {
              <section>
                <h2 class="text-2xl font-bold text-ink-dark mb-5">
                  {{ lang.currentLang() === 'es' ? 'Flujos Críticos de Negocio' : 'Critical Business Flows' }}
                </h2>

                <div class="flex flex-col gap-5">
                  @for (flow of project.businessFlows; track flow.title.es) {
                    <div class="p-6 rounded-2xl bg-surface border border-ink-lighter shadow-sm">
                      <div class="flex items-start gap-3 mb-3">
                        <div class="p-2 rounded-xl bg-primary-primary/10 text-primary-primary shrink-0">
                          <mat-icon fontSet="material-symbols-outlined">{{ flow.icon }}</mat-icon>
                        </div>
                        <div>
                          <h3 class="text-lg font-bold text-ink-dark">
                            {{ flow.title[lang.currentLang()] }}
                          </h3>
                          <p class="text-sm text-ink-light mt-0.5">
                            {{ flow.summary[lang.currentLang()] }}
                          </p>
                        </div>
                      </div>

                      <ol class="mt-4 space-y-2.5 pl-5 list-decimal text-sm text-ink-middle leading-relaxed">
                        @for (step of flow.steps[lang.currentLang()]; track $index) {
                          <li>{{ step }}</li>
                        }
                      </ol>
                    </div>
                  }
                </div>
              </section>
            }

          </div>

          <aside class="flex flex-col gap-6">

            <div class="flex flex-col gap-3">
              @if (project.liveUrl) {
                <a [href]="project.liveUrl" target="_blank" rel="noopener noreferrer" mat-flat-button class="!bg-primary-primary !text-white !h-12 !text-base !rounded-xl">
                  {{ lang.dict().projects.live }}
                  <mat-icon class="ml-2">open_in_new</mat-icon>
                </a>
              }

              @if (project.repoUrl && !project.isPrivateRepo) {
                <a [href]="project.repoUrl" target="_blank" rel="noopener noreferrer" mat-stroked-button class="!border-primary-primary !text-primary-primary !h-12 !text-base !rounded-xl">
                  {{ lang.dict().projects.code }}
                  <mat-icon class="ml-2">code</mat-icon>
                </a>
              }

              @if (project.isPrivateRepo) {
                <div class="p-4 rounded-2xl bg-surface border border-ink-lighter text-sm">
                  <div class="flex items-center gap-2 font-bold text-ink-dark mb-1.5">
                    <mat-icon fontSet="material-symbols-outlined" class="!text-base text-primary-primary">lock</mat-icon>
                    <span>{{ lang.dict().projects.privateCode }}</span>
                  </div>
                  <p class="text-xs text-ink-middle leading-relaxed">
                    {{ lang.dict().projects.privateCodeNote }}
                  </p>
                </div>
              }
            </div>

            @if (project.role || project.year) {
              <div class="p-6 bg-surface rounded-2xl shadow-sm border border-ink-lighter space-y-4">
                @if (project.role) {
                  <div>
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-ink-light mb-1">
                      {{ lang.dict().projects.roleLabel }}
                    </span>
                    <span class="font-medium text-ink-dark text-sm">
                      {{ project.role[lang.currentLang()] }}
                    </span>
                  </div>
                }
                @if (project.year) {
                  <div>
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-ink-light mb-1">
                      {{ lang.currentLang() === 'es' ? 'Año' : 'Year' }}
                    </span>
                    <span class="font-medium text-ink-dark text-sm">{{ project.year }}</span>
                  </div>
                }
              </div>
            }

            <div class="p-6 bg-surface rounded-2xl shadow-sm border border-ink-lighter">
              <h3 class="font-bold text-ink-dark mb-4">{{ lang.dict().projects.technologies }}</h3>
              <div class="flex flex-wrap gap-2">
                @for (techId of project.techStack; track techId) {
                  <span class="px-3 py-1 rounded-full bg-primary-primary/10 text-primary-primary font-medium text-xs uppercase tracking-wide">
                    {{ projectsService.getTechName(techId) }}
                  </span>
                }
              </div>
            </div>

          </aside>
        </div>

        <!-- Secciones a ancho completo para máxima legibilidad -->
        @if (project.architectureDiagram) {
          <section class="mt-12">
            <div class="flex items-center justify-between gap-4 mb-4">
              <h2 class="text-2xl font-bold text-ink-dark">
                {{ lang.dict().projects.architectureTitle }}
              </h2>
              <a
                [attr.href]="project.architectureDiagram"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-primary-primary hover:underline shrink-0"
              >
                <mat-icon fontSet="material-symbols-outlined" class="!w-4 !h-4 !text-[16px] leading-none">open_in_new</mat-icon>
                <span>{{ lang.currentLang() === 'es' ? 'Ver en pantalla completa' : 'View full size' }}</span>
              </a>
            </div>

            <a
              [attr.href]="project.architectureDiagram"
              target="_blank"
              rel="noopener noreferrer"
              class="block p-3 sm:p-4 rounded-2xl overflow-hidden border border-ink-lighter bg-surface shadow-sm hover:shadow-lg transition-shadow cursor-zoom-in"
            >
              <img
                [attr.src]="project.architectureDiagram"
                [alt]="lang.dict().projects.architectureTitle"
                class="w-full h-auto rounded-xl object-contain"
                loading="lazy"
              >
            </a>
          </section>
        }

        @if (project.tradeOffs?.length) {
          <section class="mt-12">
            <h2 class="text-2xl font-bold text-ink-dark mb-6">
              {{ lang.currentLang() === 'es' ? 'Decisiones Técnicas y Trade-offs' : 'Technical Decisions & Trade-offs' }}
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              @for (item of project.tradeOffs; track item.decision.es) {
                <div class="p-6 rounded-2xl bg-surface border border-ink-lighter shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <h3 class="text-base font-bold text-ink-dark mb-2">
                      {{ item.decision[lang.currentLang()] }}
                    </h3>
                    <p class="text-sm text-ink-middle leading-relaxed">
                      <strong class="text-primary-primary">
                        {{ lang.currentLang() === 'es' ? 'Por qué: ' : 'Why: ' }}
                      </strong>
                      {{ item.rationale[lang.currentLang()] }}
                    </p>
                  </div>

                  <div class="p-3.5 rounded-xl bg-background-secondary text-xs text-ink-middle leading-relaxed border-l-4 border-primary-primary">
                    <strong class="block text-ink-dark uppercase tracking-wider text-[10px] mb-1">
                      {{ lang.currentLang() === 'es' ? 'Trade-off aceptado' : 'Accepted Trade-off' }}
                    </strong>
                    {{ item.tradeOff[lang.currentLang()] }}
                  </div>
                </div>
              }
            </div>
          </section>
        }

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

  constructor() {
    effect(() => {
      this.id();
      this.currentImgIndex.set(0);
    });
  }

  get project() {
    return this.projectsService.getProjectById(this.id());
  }

  getParagraphs(text: string): string[] {
    return text.split('\n\n').filter(p => p.trim().length > 0);
  }

  nextImage() {
    if (this.project) this.currentImgIndex.update(i => (i + 1) % this.project!.images.length);
  }

  prevImage() {
    if (this.project) this.currentImgIndex.update(i => (i - 1 + this.project!.images.length) % this.project!.images.length);
  }
}