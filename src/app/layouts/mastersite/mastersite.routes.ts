import { Routes } from '@angular/router';

export const MasterSiteRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../shared-layout/shared-layout.component').then(m => m.SharedLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./homepage/homepage.component').then(m => m.HomePageComponent)
      },
      {
        path: 'reserver',
        loadChildren:() =>
          import('./reserve-management/reserve-routing').then(m => m.routes)
      }
      // Add more child routes here if needed
    ]
  }
];