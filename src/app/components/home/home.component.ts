// src/app/pages/home/home.component.ts
import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormGroupDirective } from '@angular/forms';
import { BlobComponent } from '../../components/blob/blob.component';
import { LanguageService } from '../../services/language.service';
import { ContactService } from '../../services/contact.service';
import { ProjectsListComponent } from '../projects/projects-list/projects-list.component';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, BlobComponent, ReactiveFormsModule, ProjectsListComponent,
    MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatSnackBarModule
  ],
  template: `
    <section class="w-full max-w-6xl mx-auto px-6 md:px-12 relative overflow-x-clip pt-24 md:pt-32 pb-24 bg-background">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
        <div class="flex flex-col justify-center text-left gap-5 order-2 md:order-1 z-10">
          <div>
            <h3 class="text-lg font-medium text-primary-secondary mb-2 tracking-wide">
              {{ lang.dict().home.greeting }}
            </h3>
            <h1 class="text-4xl md:text-5xl lg:text-5xl font-bold text-ink-dark tracking-tight leading-[1.1]">
              {{ lang.dict().home.role }}
            </h1>
          </div>
          <p class="text-ink-middle text-base md:text-lg leading-relaxed max-w-md">
            {{ lang.dict().home.description }}
          </p>
          <div class="mt-4 flex flex-wrap gap-4 items-center">
            <a href="#contact" class="inline-block px-8 py-3 bg-primary-primary text-white font-medium rounded-full hover:bg-primary-secondary transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              {{ lang.dict().home.contactBtn }}
            </a>
            <a
              [href]="cvUrl()"
              [attr.download]="cvFileName()"
              class="md:hidden inline-block px-8 py-3 border-2 border-primary-primary text-primary-primary font-medium rounded-full hover:bg-primary-primary/10 transition-all"
            >
              {{ lang.dict().nav.cv }}
            </a>
          </div>
        </div>
        <div class="flex items-center justify-end order-1 md:order-2">
          <div class="hidden md:block hover:scale-105 transition-transform duration-500">
             <app-blob size="300" colorClass="text-primary-primary" imageUrl="/foto1portfolio3.webp"></app-blob>
          </div>

          <div class="block md:hidden mx-auto">
             <app-blob size="280" colorClass="text-primary-primary" imageUrl="/foto1portfolio3.webp"></app-blob>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="py-20 w-full bg-background-secondary">
      <div class="max-w-6xl mx-auto px-6 md:px-12">

        <div class="mb-16">
          <div class="text-center mb-12">
             <h2 class="text-3xl font-bold text-ink-dark">{{ lang.dict().home.aboutMeTitle }}</h2>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            <!-- COLUMNA IZQUIERDA (Educación e Idiomas) -->
            <div class="lg:col-span-4 bg-surface rounded-3xl p-8 shadow-sm border border-transparent hover:border-primary-primary/20 hover:shadow-md transition-all text-center flex flex-col items-center">

               <!-- Bloque de Educación -->
               <div class="w-20 h-20 bg-primary-primary/10 text-primary-primary rounded-full flex items-center justify-center mb-6">
                  <mat-icon fontSet="material-symbols-outlined" class="scale-[2]">school</mat-icon>
               </div>
               <h3 class="text-xl font-bold text-ink-dark mb-1">{{ lang.dict().home.educationDegree }}</h3>
               <p class="text-primary-secondary font-bold mb-8 uppercase tracking-widest text-xs">{{ lang.dict().home.educationStatus }}</p>

               <div class="w-full bg-background-secondary rounded-full h-2 mb-3 relative overflow-hidden">
                 <div class="bg-primary-primary h-2 rounded-full absolute left-0 top-0" style="width: 80%"></div>
               </div>
               <div class="flex justify-between w-full text-[10px] text-ink-light font-bold uppercase tracking-wider">
                 <span>{{ lang.dict().home.eduStart }}</span>
                 <span>{{ lang.dict().home.eduInstitution }}</span>
                 <span>{{ lang.dict().home.eduEnd }}</span>
               </div>

               <!-- SEPARADOR -->
               <hr class="border-ink-lighter w-full my-8">

               <!-- BLOQUE DE IDIOMAS DESTACADO -->
               <div class="w-full">
                 <h3 class="text-xs font-bold text-primary-primary uppercase tracking-widest mb-5">{{ lang.dict().home.languagesTitle }}</h3>

                 <div class="flex flex-col gap-3">
                   <!-- Español -->
                   <div class="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-transparent hover:border-primary-tertiary transition-colors">
                     <div class="flex items-center gap-3">
                       <span class="text-2xl drop-shadow-sm" translate="no">🇦🇷</span>
                       <span class="font-bold text-ink-dark">{{ lang.dict().home.spanish }}</span>
                     </div>
                     <span class="text-[10px] font-bold px-2.5 py-1 bg-primary-primary/10 text-primary-primary rounded-md uppercase tracking-wider">
                       {{ lang.dict().home.spanishLevel }}
                     </span>
                   </div>

                   <!-- Inglés -->
                   <div class="flex items-center justify-between p-3 rounded-xl bg-background-secondary border border-transparent hover:border-primary-tertiary transition-colors">
                     <div class="flex items-center gap-3">
                       <span class="text-2xl drop-shadow-sm" translate="no">🇺🇸</span>
                       <span class="font-bold text-ink-dark">{{ lang.dict().home.english }}</span>
                     </div>
                     <span class="text-[10px] font-bold px-2.5 py-1 bg-primary-primary/10 text-primary-primary rounded-md uppercase tracking-wider">
                       {{ lang.dict().home.englishLevel }}
                     </span>
                   </div>
                 </div>
               </div>

            </div>

            <div class="lg:col-span-8 bg-surface rounded-3xl p-8 shadow-sm border border-transparent">

              <div class="flex gap-6 sm:gap-8 border-b border-ink-lighter mb-8 overflow-x-auto no-scrollbar">
                <button (click)="activeAboutTab.set('education')"
                        class="pb-4 text-sm uppercase tracking-widest font-bold transition-colors whitespace-nowrap border-b-2"
                        [ngClass]="activeAboutTab() === 'education' ? 'text-primary-primary border-primary-primary' : 'text-ink-light border-transparent hover:text-ink-middle'">
                  {{ lang.dict().home.tabEducation }}
                </button>
                <button (click)="activeAboutTab.set('experience')"
                        class="pb-4 text-sm uppercase tracking-widest font-bold transition-colors whitespace-nowrap border-b-2"
                        [ngClass]="activeAboutTab() === 'experience' ? 'text-primary-primary border-primary-primary' : 'text-ink-light border-transparent hover:text-ink-middle'">
                  {{ lang.dict().home.tabExperience }}
                </button>
                <button (click)="activeAboutTab.set('security')"
                        class="pb-4 text-sm uppercase tracking-widest font-bold transition-colors whitespace-nowrap border-b-2"
                        [ngClass]="activeAboutTab() === 'security' ? 'text-primary-primary border-primary-primary' : 'text-ink-light border-transparent hover:text-ink-middle'">
                  {{ lang.dict().home.tabSecurity }}
                </button>
                <button (click)="activeAboutTab.set('interests')"
                        class="pb-4 text-sm uppercase tracking-widest font-bold transition-colors whitespace-nowrap border-b-2"
                        [ngClass]="activeAboutTab() === 'interests' ? 'text-primary-primary border-primary-primary' : 'text-ink-light border-transparent hover:text-ink-middle'">
                  {{ lang.dict().home.tabInterests }}
                </button>
              </div>

              <div class="min-h-[150px] text-ink-middle text-base leading-relaxed">
                @switch (activeAboutTab()) {
                  @case ('education') {
                    <p>{{ lang.dict().home.educationDesc }}</p>
                  }
                  @case ('experience') {
                    <p>{{ lang.dict().home.experienceDesc }}</p>
                  }
                  @case ('security') {
                    <div class="flex flex-col gap-6">
                      <p>{{ lang.dict().home.securitySection.intro }}</p>

                      <!-- Bloque 1: Monitoreo, Análisis de Logs & Operaciones SOC -->
                      <div class="p-5 rounded-2xl bg-background-secondary border border-transparent hover:border-primary-tertiary transition-colors flex flex-col gap-4">
                        <div class="flex items-start gap-3">
                          <div class="p-2 rounded-xl bg-primary-primary/10 text-primary-primary mt-0.5">
                            <mat-icon fontSet="material-symbols-outlined">troubleshoot</mat-icon>
                          </div>
                          <div>
                            <h4 class="text-lg font-bold text-ink-dark leading-snug">
                              {{ lang.dict().home.securitySection.soc.title }}
                            </h4>
                            <p class="text-xs font-medium text-primary-secondary">
                              {{ lang.dict().home.securitySection.soc.subtitle }}
                            </p>
                          </div>
                        </div>

                        <p class="text-sm leading-relaxed">
                          {{ lang.dict().home.securitySection.soc.description }}
                        </p>

                        <div>
                          <span class="block text-[10px] font-bold text-ink-light uppercase tracking-wider mb-2">
                            {{ lang.dict().home.securitySection.soc.capabilitiesLabel }}
                          </span>
                          <div class="flex flex-wrap gap-1.5">
                            @for (item of lang.dict().home.securitySection.soc.capabilities; track item) {
                              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-surface text-ink-middle border border-ink-lighter">
                                {{ item }}
                              </span>
                            }
                          </div>
                        </div>
                      </div>

                      <!-- Bloque 2: Seguridad Ofensiva Avanzada + Descarga de Informe Técnico -->
                      <div class="p-5 rounded-2xl bg-background-secondary border border-transparent hover:border-primary-tertiary transition-colors flex flex-col gap-4">
                        <div class="flex flex-wrap items-start justify-between gap-2">
                          <div class="flex items-start gap-3">
                            <div class="p-2 rounded-xl bg-primary-primary/10 text-primary-primary mt-0.5">
                              <mat-icon fontSet="material-symbols-outlined">security</mat-icon>
                            </div>
                            <div>
                              <h4 class="text-lg font-bold text-ink-dark leading-snug">
                                {{ lang.dict().home.securitySection.course.title }}
                              </h4>
                              <p class="text-xs font-medium text-ink-light">
                                {{ lang.dict().home.securitySection.course.subtitle }}
                              </p>
                            </div>
                          </div>
                          <span class="text-[10px] font-bold px-2.5 py-1 bg-primary-primary/10 text-primary-primary rounded-md uppercase tracking-wider">
                            {{ lang.dict().home.securitySection.course.period }}
                          </span>
                        </div>

                        <p class="text-sm leading-relaxed">
                          {{ lang.dict().home.securitySection.course.description }}
                        </p>

                        <!-- Informe Técnico CVE-2021-3156 -->
                        <div class="p-4 rounded-xl bg-surface border-l-4 border-primary-primary flex flex-col gap-2.5">
                          <div class="flex items-center gap-2 text-primary-primary font-bold text-xs uppercase tracking-wider">
                            <mat-icon fontSet="material-symbols-outlined" class="scale-75">bug_report</mat-icon>
                            <span>{{ lang.dict().home.securitySection.course.highlightTitle }}</span>
                          </div>
                          <p class="text-sm text-ink-middle leading-relaxed">
                            {{ lang.dict().home.securitySection.course.highlightDesc }}
                          </p>
                          <div class="pt-1">
                            <a
                              href="/docs/Informe-Tecnico-CVE-2021-3156.pdf"
                              download="Informe-Tecnico-CVE-2021-3156-Fernanda-Munoz.pdf"
                              class="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl bg-primary-primary/10 text-primary-primary hover:bg-primary-primary hover:text-white transition-colors"
                            >
                              <mat-icon fontSet="material-symbols-outlined" class="!w-4 !h-4 !text-[16px] leading-none">download</mat-icon>
                              <span>{{ lang.dict().home.securitySection.course.downloadReportLabel }}</span>
                            </a>
                          </div>
                        </div>

                        <div>
                          <span class="block text-[10px] font-bold text-ink-light uppercase tracking-wider mb-2">
                            {{ lang.dict().home.securitySection.course.toolsLabel }}
                          </span>
                          <div class="flex flex-wrap gap-1.5">
                            @for (tool of lang.dict().home.securitySection.course.tools; track tool) {
                              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-surface text-ink-middle border border-ink-lighter">
                                {{ tool }}
                              </span>
                            }
                          </div>
                        </div>
                      </div>

                      <!-- Bloque 3: Hacklab 2026 Internacional + Descarga de Certificado -->
                      <div class="p-5 rounded-2xl bg-background-secondary border border-transparent hover:border-primary-tertiary transition-colors flex flex-col gap-4">
                        <div class="flex flex-wrap items-start justify-between gap-2">
                          <div class="flex items-start gap-3">
                            <div class="p-2 rounded-xl bg-primary-primary/10 text-primary-primary mt-0.5">
                              <mat-icon fontSet="material-symbols-outlined">emoji_events</mat-icon>
                            </div>
                            <div>
                              <h4 class="text-lg font-bold text-ink-dark leading-snug">
                                {{ lang.dict().home.securitySection.ctf.title }}
                              </h4>
                              <p class="text-xs font-medium text-ink-light">
                                {{ lang.dict().home.securitySection.ctf.subtitle }}
                              </p>
                            </div>
                          </div>
                          <div class="flex items-center gap-1.5">
                            <span class="text-[10px] font-bold px-2.5 py-1 bg-primary-primary/10 text-primary-primary rounded-md uppercase tracking-wider">
                              {{ lang.dict().home.securitySection.ctf.period }}
                            </span>
                            <span class="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 bg-primary-primary text-white rounded-md uppercase tracking-wider">
                              <mat-icon fontSet="material-symbols-outlined" class="!w-3.5 !h-3.5 !text-[14px] leading-none">verified</mat-icon>
                              {{ lang.dict().home.securitySection.ctf.badge }}
                            </span>
                          </div>
                        </div>

                        <p class="text-sm leading-relaxed">
                          {{ lang.dict().home.securitySection.ctf.description }}
                        </p>

                        <div>
                          <a
                            href="/docs/Certificado-Hacklab-2026.pdf"
                            download="Certificado-Hacklab-2026-Fernanda-Munoz.pdf"
                            class="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl bg-primary-primary/10 text-primary-primary hover:bg-primary-primary hover:text-white transition-colors"
                          >
                            <mat-icon fontSet="material-symbols-outlined" class="!w-4 !h-4 !text-[16px] leading-none">download</mat-icon>
                            <span>{{ lang.dict().home.securitySection.ctf.downloadCertLabel }}</span>
                          </a>
                        </div>

                        <div>
                          <span class="block text-[10px] font-bold text-ink-light uppercase tracking-wider mb-2">
                            {{ lang.dict().home.securitySection.ctf.topicsLabel }}
                          </span>
                          <div class="flex flex-wrap gap-1.5">
                            @for (topic of lang.dict().home.securitySection.ctf.topics; track topic) {
                              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-surface text-ink-middle border border-ink-lighter">
                                {{ topic }}
                              </span>
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  }
                  @case ('interests') {
                    <p>{{ lang.dict().home.interestsDesc }}</p>
                  }
                }
              </div>
            </div>
          </div>
        </div>

        <div class="bg-surface rounded-3xl p-8 lg:p-10 shadow-sm border border-transparent hover:border-primary-primary/20 hover:shadow-md transition-all">

          <div class="flex items-center gap-4 mb-8">
            <div class="p-3 bg-primary-primary/10 rounded-xl text-primary-primary">
              <mat-icon fontSet="material-symbols-outlined" class="scale-125">data_object</mat-icon>
            </div>
            <h2 class="text-2xl font-bold text-ink-dark">{{ lang.dict().home.techTitle }}</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">

            <div>
              <h3 class="text-xs font-bold text-primary-primary uppercase tracking-widest mb-6">{{ lang.dict().home.coreTechTitle }}</h3>
              <div class="grid grid-cols-3 gap-4">
                @for (tech of coreTechnologies(); track tech.name) {
                  <div class="flex flex-col items-center justify-center p-4 rounded-xl bg-background hover:bg-background-secondary border border-transparent hover:border-primary-primary/50 transition-all group cursor-default shadow-sm hover:shadow-md">

                    <div class="w-10 h-10 mb-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      @if (failedImages().has(tech.name)) {
                        <div class="w-full h-full bg-background-secondary rounded-full flex items-center justify-center text-ink-light group-hover:text-primary-primary transition-colors">
                          <mat-icon fontSet="material-symbols-outlined">code</mat-icon>
                        </div>
                      } @else {
                        <img [attr.src]="tech.icon" (error)="onImageError(tech.name)" class="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-all duration-300 dark:invert-0" [alt]="tech.name">
                      }
                    </div>

                    <span class="text-xs font-bold text-ink-middle group-hover:text-primary-primary uppercase tracking-wide text-center">{{ tech.name }}</span>
                  </div>
                }
              </div>
            </div>

            <div>
              <h3 class="text-xs font-bold text-ink-light uppercase tracking-widest mb-6">{{ lang.dict().home.compTechTitle }}</h3>
              <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-4">
                @for (tech of complementTechnologies(); track tech.name) {
                  <div class="flex flex-col items-center justify-center p-3 rounded-xl bg-background-secondary hover:bg-background border border-transparent hover:border-primary-tertiary transition-all group cursor-default">

                    <div class="w-6 h-6 mb-1 flex items-center justify-center transition-colors duration-300">
                      @if (failedImages().has(tech.name)) {
                        <div class="w-full h-full rounded flex items-center justify-center text-ink-light group-hover:text-primary-primary transition-colors">
                          <mat-icon fontSet="material-symbols-outlined" class="scale-75">extension</mat-icon>
                        </div>
                      } @else {
                        <img [attr.src]="tech.icon" (error)="onImageError(tech.name)"
                          class="w-full h-full object-contain transition-all duration-300"
                          [ngClass]="tech.name === 'GitHub' ? 'logo-adaptable' : 'grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100'"
                          [alt]="tech.name">
                      }
                    </div>

                    <span class="text-[10px] font-bold text-ink-light group-hover:text-ink-dark uppercase tracking-wider text-center">{{ tech.name }}</span>
                  </div>
                }
              </div>
            </div>

          </div>

          <hr class="border-ink-lighter my-8">

          <div class="w-full">
            <h3 class="text-xs font-bold text-primary-primary uppercase tracking-widest mb-6">{{ lang.dict().home.softSkillsTitle }}</h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              @for (skill of lang.dict().home.softSkills; track skill.text) {
                <div class="flex items-center gap-3 text-sm text-ink-middle bg-background p-3 rounded-xl border border-transparent hover:border-primary-tertiary transition-colors shadow-sm">

                  <div class="flex-shrink-0 flex items-center justify-center bg-primary-primary/10 rounded-full p-1.5 text-primary-primary">
                     <mat-icon fontSet="material-symbols-outlined" class="scale-75">{{ skill.icon }}</mat-icon>
                  </div>

                  <span class="font-medium leading-tight min-w-0 break-words">{{ skill.text }}</span>

                </div>
              }
            </div>
          </div>

        </div>

      </div>
    </section>

    <section id="projects" class="py-10 w-full bg-background">
       <app-projects-list></app-projects-list>
    </section>

    <section id="contact" class="py-20 w-full mb-20 bg-background-secondary">
      <div class="max-w-4xl mx-auto px-6 md:px-12 text-center">

        <h2 class="text-3xl font-bold text-ink-dark mb-2">{{ lang.dict().contact.title }}</h2>
        <p class="text-ink-middle mb-10">{{ lang.dict().contact.subtitle }}</p>

        <div class="bg-surface p-8 rounded-3xl shadow-lg border border-ink-lighter text-left relative z-10">

          @if (statusMessage()) {
            <div class="p-4 mb-6 rounded-xl flex items-start gap-3 transition-all duration-300 border"
                 [ngClass]="statusMessage()?.type === 'success' ? 'bg-primary-primary/10 text-primary-primary border-primary-primary/20' : 'bg-error/10 text-error border-error/20'">
              <mat-icon fontSet="material-symbols-outlined" class="mt-0.5">
                {{ statusMessage()?.type === 'success' ? 'check_circle' : 'cloud_off' }}
              </mat-icon>
              <div class="flex flex-col">
                <span class="font-bold text-sm uppercase tracking-wide mb-1">
                  {{ statusMessage()?.type === 'success' ? (lang.currentLang() === 'es' ? '¡Éxito!' : 'Success!') : (lang.currentLang() === 'es' ? 'Error de conexión' : 'Connection Error') }}
                </span>
                <span class="text-sm opacity-90">{{ statusMessage()?.text }}</span>
              </div>
            </div>
          }

          <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>{{ lang.dict().contact.nameLabel }}</mat-label>
                <input matInput formControlName="name" maxlength="100" [placeholder]="lang.dict().contact.namePlaceholder" (input)="clearStatus()">
                <mat-icon matSuffix class="text-ink-light">person</mat-icon>
                <mat-error *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">{{ lang.dict().contact.nameError }}</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>{{ lang.dict().contact.emailLabel }}</mat-label>
                <input matInput formControlName="email" maxlength="254" [placeholder]="lang.dict().contact.emailPlaceholder" (input)="clearStatus()">
                <mat-icon matSuffix class="text-ink-light">email</mat-icon>
                <mat-error *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">{{ lang.dict().contact.emailError }}</mat-error>
              </mat-form-field>
            </div>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>{{ lang.dict().contact.msgLabel }}</mat-label>
              <textarea matInput formControlName="message" rows="5" maxlength="1000" class="resize-y" [placeholder]="lang.dict().contact.msgPlaceholder" (input)="clearStatus()"></textarea>

              <mat-hint align="end" class="text-ink-light">
                {{ contactForm.get('message')?.value?.length || 0 }}/1000
              </mat-hint>

              <mat-error *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched">{{ lang.dict().contact.msgError }}</mat-error>
            </mat-form-field>

            <div class="text-right mt-2">
              <button mat-flat-button type="submit"
                      [disabled]="contactForm.invalid || isLoading()"
                      class="w-full md:w-auto !py-6 !px-8 !rounded-xl !bg-primary-primary !text-white !font-bold hover:!bg-primary-secondary transition-colors disabled:opacity-50">
                <div class="flex items-center justify-center gap-2">
                  @if (isLoading()) {
                    <mat-progress-spinner mode="indeterminate" diameter="20" class="text-white"></mat-progress-spinner>
                    <span>{{ lang.dict().contact.btnSending }}</span>
                  } @else {
                    <mat-icon>send</mat-icon>
                    <span>{{ lang.dict().contact.btnSend }}</span>
                  }
                </div>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {
  lang = inject(LanguageService);
  contactService = inject(ContactService);
  fb = inject(FormBuilder);
  snackBar = inject(MatSnackBar);

  @ViewChild(FormGroupDirective) formDirective!: FormGroupDirective;

  cvUrl = computed(() =>
    this.lang.currentLang() === 'es'
      ? '/cv/CV-Fernanda-Munoz-ES.pdf'
      : '/cv/CV-Fernanda-Munoz-EN.pdf'
  );

  cvFileName = computed(() =>
    this.lang.currentLang() === 'es'
      ? 'CV-Fernanda-Munoz-ES.pdf'
      : 'CV-Fernanda-Munoz-EN.pdf'
  );

  isLoading = signal(false);
  statusMessage = signal<{ type: 'success' | 'error', text: string } | null>(null);
  failedImages = signal<Set<string>>(new Set());
  activeAboutTab = signal<'education' | 'experience' | 'security' | 'interests'>('education');

  contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    message: ['', [Validators.required, Validators.maxLength(1000)]]
  });

  // Tecnologías de Backend
  coreTechnologies = signal([
    { name: 'Go', icon: '/icons/go.svg' },
    { name: 'Java', icon: '/icons/java.svg' },
    { name: 'Python', icon: '/icons/python.svg' },
    { name: 'PostgreSQL', icon: '/icons/postgresql.svg' },
    { name: 'MongoDB', icon: '/icons/mongodb.svg' },
    { name: 'RabbitMQ', icon: '/icons/rabbitmq.svg' },
    { name: 'Redis', icon: '/icons/redis.svg' },
    { name: 'Spring Boot', icon: '/icons/spring-boot.svg' },
    { name: 'Spring Security', icon: '/icons/spring-security.svg' },
    { name: 'Kotlin', icon: '/icons/kotlin.svg' },
  ]);

  // Herramientas complementarias
  complementTechnologies = signal([
    { name: 'Angular', icon: '/icons/angular.svg' },
    { name: 'TypeScript', icon: '/icons/typescript.svg' },
    { name: 'Tailwind', icon: '/icons/tailwind-css.svg' },
    { name: 'AWS', icon: '/icons/aws.svg' },
    { name: 'AWS Lambda', icon: '/icons/aws-lambda.svg' },
    { name: 'Linux', icon: '/icons/linux.svg' },
    { name: 'Docker', icon: '/icons/docker.svg' },
    { name: 'Git', icon: '/icons/git.svg' },
    { name: 'GitHub', icon: '/icons/github.svg' },
    { name: 'GitHub Actions', icon: '/icons/github-actions.svg' }
  ]);

  onImageError(techName: string) {
    this.failedImages.update(set => {
      const newSet = new Set(set);
      newSet.add(techName);
      return newSet;
    });
  }

  clearStatus() {
    this.statusMessage.set(null);
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isLoading.set(true);
      this.clearStatus();

      const formData = this.contactForm.value;

      this.contactService.sendMessage(formData).subscribe({
        next: (response) => {
          this.isLoading.set(false);
          this.statusMessage.set({ type: 'success', text: this.lang.dict().contact.successMsg });
          this.snackBar.open(this.lang.dict().contact.successMsg, this.lang.dict().contact.closeMsg, { duration: 5000, panelClass: ['success-snackbar'] });
          this.formDirective.resetForm();
          this.contactForm.reset();
          setTimeout(() => this.clearStatus(), 8000);
        },
        error: (error) => {
          this.isLoading.set(false);
          console.error('Error al enviar:', error);

          let customErrorText = this.lang.dict().contact.errorMsg;
          if (error.status === 0 || error.status >= 500) {
            customErrorText = this.lang.currentLang() === 'es'
              ? 'El servicio de mensajería no está disponible en este momento.'
              : 'The messaging service is currently unavailable.';
          }
          this.statusMessage.set({ type: 'error', text: customErrorText });
        }
      });
    }
  }
}