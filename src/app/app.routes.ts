import { Routes } from '@angular/router';
import { ProjectsListComponent } from './components/projects/projects-list/projects-list.component';
import { ProjectDetailComponent } from './components/projects/project-detail/project-detail.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Página por defecto
  { path: 'projects/:id', component: ProjectDetailComponent },
  { path: '**', redirectTo: '' } // Si la ruta no existe, vuelve al home
];