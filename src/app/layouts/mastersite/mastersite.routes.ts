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
        loadComponent:() =>
          import('./ReserveMgmt/reserve.component').then(m => m.ReserveComponent)
      }
      // Add more child routes here if needed
    ]
  }
];