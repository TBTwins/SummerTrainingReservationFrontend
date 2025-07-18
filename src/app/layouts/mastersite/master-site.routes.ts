import { Routes } from '@angular/router';

export const MasterSiteRoutes: Routes = [
  {
   path: '',
    loadComponent: () =>
      import('./master-site.component').then(m => m.MasterSiteComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./home-page/home-page').then(m => m.HomePage)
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
      },
      {
        path:'building-management',
        loadComponent: () =>
          import('./building-management/building-management').then(m => m.BuildingManagementComponent)
      },
      {
        path:'report-management',
        loadComponent: () =>
          import('./report-management/report-management').then(m => m.ReportManagement)
      },
      {
        path:'assignments-management',
        loadComponent: () =>
          import('./assignments-management/assignments-management').then(m => m.AssignmentsManagement)
      },
      {
        path:'reservation-assignments',
        loadComponent: () =>
          import('./reservation-assignments/reservation-assignments').then(m => m.ReservationAssignments)
      },
      // Add more child routes here if needed
    ]
  }
];
