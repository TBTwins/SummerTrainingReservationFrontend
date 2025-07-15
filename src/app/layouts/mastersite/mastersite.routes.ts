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
        loadComponent:() =>
          import('./ReserveMgmt/reserve.component').then(m => m.ReserveComponent)
      }
      // Add more child routes here if needed
    ]
  }
];