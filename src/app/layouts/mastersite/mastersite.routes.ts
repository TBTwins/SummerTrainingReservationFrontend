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
        path: 'reservation-management',
        loadChildren:() =>
          import('./reserve-management/reserve-routing').then(m => m.routes)
      },
      {
        path: 'user-management',
        loadComponent:() =>
          import('./user-management/user-mgmt-page/user-mgmt-page').then(m => m.UserMgmtPage)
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