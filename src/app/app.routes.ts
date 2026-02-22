import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Resume Builder - Create Professional Resumes Online'
  },
  {
    path: 'builder',
    loadComponent: () =>
      import('./features/builder/builder.component').then(
        (m) => m.BuilderComponent
      ),
    title: 'Build Your Resume'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
