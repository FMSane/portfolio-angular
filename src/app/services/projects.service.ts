// src/app/services/projects.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Project, Tech } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectsService {

  technologies = signal<Tech[]>([
    { id: 'angular', name: 'Angular', icon: '/icons/angular.svg' },
    { id: 'java', name: 'Java', icon: '/icons/java.svg' },
    { id: 'go', name: 'Go', icon: '/icons/go.svg' },
  ]);

  private projectsData: Project[] = [
    {
      id: 'portfolio-v1',
      title: { es: 'Portfolio Personal', en: 'Personal Portfolio' },
      shortDescription: {
        es: 'Mi portafolio personal hecho con Angular 19.',
        en: 'My personal portfolio built with Angular 19.'
      },
      fullDescription: {
        es: 'Un proyecto completo utilizando las últimas características de Angular como Signals...',
        en: 'A complete project utilizing the latest Angular features like Signals...'
      },
      images: ['82QD00DHUS-16gb-1.webp'],
      techStack: ['angular', 'java'],
      liveUrl: 'https://tu-portfolio.com',
      repoUrl: 'https://github.com/tu/repo'
    },
    {
      id: 'portfolio-v2',
      title: { es: 'Otro Proyecto', en: 'Another Project' },
      shortDescription: {
        es: 'Un portfolio hecho con algo más.',
        en: 'A portfolio made with something else.'
      },
      fullDescription: {
        es: 'Un proyecto completo utilizando...',
        en: 'A complete project using...'
      },
      images: ['1200Wx1200H-A-Lavarropas-Drean-NEXT6.06.ECO-1.jpg', '82QD00DHUS-16gb-1.webp'],
      techStack: ['angular', 'go'],
      liveUrl: 'https://tu-portfolio.com',
      repoUrl: 'https://github.com/tu/repo',
      status: 'development' // Marca el proyecto en desarrollo
    },
  ];

  projects = signal<Project[]>(this.projectsData);
  activeFilters = signal<string[]>([]);

  filteredProjects = computed(() => {
    const active = this.activeFilters();
    const all = this.projects();
    if (active.length === 0) return all;
    return all.filter(p => active.every(techId => p.techStack.includes(techId)));
  });

  toggleFilter(techId: string) {
    this.activeFilters.update(filters => {
      if (filters.includes(techId)) return filters.filter(id => id !== techId);
      return [...filters, techId];
    });
  }

  getProjectById(id: string) {
    return this.projectsData.find(p => p.id === id);
  }
}