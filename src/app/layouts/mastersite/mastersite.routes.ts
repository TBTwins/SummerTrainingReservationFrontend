import { Routes } from '@angular/router';

export const MasterSiteRoutes: Routes = [
  {
   path: '',
    loadComponent: () =>
      import('./mastersite.component').then(m => m.MastersiteComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./homepage/homepage.component').then(m => m.HomePageComponent)
      },
      {
        path: 'reservation-managmenet',
        loadChildren:() =>
          import('./reserve-management/reserve-routing').then(m => m.routes)
      }
      // Add more child routes here if needed
    ]
  }
];