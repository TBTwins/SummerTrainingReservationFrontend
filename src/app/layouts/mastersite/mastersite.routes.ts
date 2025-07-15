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
        path: 'create-reservation',
        loadChildren:() =>
          import('./reserve-management/reserve-routing').then(m => m.routes)
      },
      {
        path: 'request-management',
        loadComponent:() =>
          import('./request-management/request-management').then(m => m.RequestManagement)
      }
      // Add more child routes here if needed
    ]
  }
];