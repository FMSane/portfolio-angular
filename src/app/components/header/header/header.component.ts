// src/app/components/header/header/header.component.ts
import { Component, HostListener, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../../services/theme.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule, MatMenuModule, MatButtonModule],
  template: `
    <header
      class="w-full bg-surface/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ease-in-out border-b border-ink-lighter"
      [class.-translate-y-full]="!isHeaderVisible()"
      [class.translate-y-0]="isHeaderVisible()"
    >
      <div class="container mx-auto flex justify-between items-center py-4 px-6 md:px-12 max-w-7xl relative">

        <div class="flex items-center z-10">
          <a routerLink="/" class="text-3xl font-bold text-primary-primary cursor-pointer hover:opacity-80 transition-opacity">
            FM
          </a>
        </div>

        <nav class="hidden lg:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0">
          <ul class="flex items-center space-x-8 font-medium text-ink-middle">
            <li><a href="#about" class="hover:text-primary-secondary transition-colors">{{ languageService.dict().nav.about }}</a></li>
            <li><a href="#projects" class="hover:text-primary-secondary transition-colors">{{ languageService.dict().nav.projects }}</a></li>
            <li><a href="#contact" class="hover:text-primary-secondary transition-colors">{{ languageService.dict().nav.contact }}</a></li>
            <li>
              <a
                [href]="cvUrl()"
                [attr.download]="cvFileName()"
                class="py-2.5 px-6 rounded-full bg-primary-primary text-white hover:bg-primary-secondary transition-all shadow-md hover:shadow-lg"
              >
                {{ languageService.dict().nav.cv }}
              </a>
            </li>
          </ul>
        </nav>

        <div class="flex items-center gap-1 sm:gap-2 z-10">
          <button
            mat-button
            [matMenuTriggerFor]="langMenu"
            (menuOpened)="onMenuOpened()"
            (menuClosed)="onMenuClosed()"
            class="!text-ink-middle !font-medium !min-w-0 px-2"
          >
            {{ languageService.currentLang().toUpperCase() }}
          </button>

          <button
            mat-icon-button
            (click)="themeService.toggleMode()"
            aria-label="Toggle color mode"
            class="transition-transform active:scale-95 text-ink-middle hover:text-primary-secondary"
          >
            <mat-icon fontSet="material-symbols-outlined" class="icon-dark-mode">dark_mode</mat-icon>
            <mat-icon fontSet="material-symbols-outlined" class="icon-light-mode">light_mode</mat-icon>
          </button>

          <button
            mat-icon-button
            [matMenuTriggerFor]="themeMenu"
            (menuOpened)="onMenuOpened()"
            (menuClosed)="onMenuClosed()"
            class="text-ink-middle hover:text-primary-secondary"
          >
            <mat-icon fontSet="material-symbols-outlined">palette</mat-icon>
          </button>

          <button
            mat-icon-button
            [matMenuTriggerFor]="mobileMenu"
            (menuOpened)="onMenuOpened()"
            (menuClosed)="onMenuClosed()"
            class="lg:!hidden text-ink-middle"
          >
            <mat-icon fontSet="material-symbols-outlined">menu</mat-icon>
          </button>
        </div>

        <mat-menu #langMenu="matMenu">
          <button mat-menu-item (click)="languageService.toggleLang('es')">ES - Español</button>
          <button mat-menu-item (click)="languageService.toggleLang('en')">EN - English</button>
        </mat-menu>

        <mat-menu #themeMenu="matMenu">
          @for (theme of themeService.themes; track theme.id) {
            <button mat-menu-item (click)="themeService.setTheme(theme.id)">
              <div class="flex items-center gap-3">
                <div class="w-4 h-4 rounded-full" [style.background-color]="theme.primary"></div>
                <span>{{ theme.displayName }}</span>
              </div>
            </button>
          }
        </mat-menu>

        <mat-menu #mobileMenu="matMenu">
          <a mat-menu-item href="#about">
            <mat-icon fontSet="material-symbols-outlined">person</mat-icon>
            <span>{{ languageService.dict().nav.about }}</span>
          </a>
          <a mat-menu-item href="#projects">
            <mat-icon fontSet="material-symbols-outlined">work</mat-icon>
            <span>{{ languageService.dict().nav.projects }}</span>
          </a>
          <a mat-menu-item href="#contact">
            <mat-icon fontSet="material-symbols-outlined">mail</mat-icon>
            <span>{{ languageService.dict().nav.contact }}</span>
          </a>
          <a mat-menu-item [href]="cvUrl()" [attr.download]="cvFileName()">
            <mat-icon fontSet="material-symbols-outlined">download</mat-icon>
            <span>{{ languageService.dict().nav.cv }}</span>
          </a>
        </mat-menu>

      </div>
    </header>
  `
})
export class HeaderComponent {
  themeService = inject(ThemeService);
  languageService = inject(LanguageService);
  private platformId = inject(PLATFORM_ID);

  cvUrl = computed(() =>
    this.languageService.currentLang() === 'es'
      ? '/cv/CV-Fernanda-Munoz-ES.pdf'
      : '/cv/CV-Fernanda-Munoz-EN.pdf'
  );

  cvFileName = computed(() =>
    this.languageService.currentLang() === 'es'
      ? 'CV-Fernanda-Munoz-ES.pdf'
      : 'CV-Fernanda-Munoz-EN.pdf'
  );

  isHeaderVisible = signal(true);
  private openMenus = 0;
  private lastScrollY = 0;
  private readonly scrollThreshold = 8;

  onMenuOpened(): void {
    this.openMenus++;
    this.isHeaderVisible.set(true);
  }

  onMenuClosed(): void {
    this.openMenus = Math.max(0, this.openMenus - 1);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const currentScrollY = Math.max(0, window.scrollY);

    if (currentScrollY <= 80 || this.openMenus > 0) {
      this.isHeaderVisible.set(true);
      this.lastScrollY = currentScrollY;
      return;
    }

    const diff = currentScrollY - this.lastScrollY;
    if (Math.abs(diff) < this.scrollThreshold) return;

    this.isHeaderVisible.set(diff < 0);
    this.lastScrollY = currentScrollY;
  }
}