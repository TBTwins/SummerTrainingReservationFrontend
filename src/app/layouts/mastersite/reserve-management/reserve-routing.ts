import { Routes } from '@angular/router';


export const routes: Routes = [
      {path: '', loadComponent: () => import('./reserve-page/reserve-page').then(m => m.ReservePage)},
      {path: 'book', loadComponent: () => import('./create-reserve/create-reserve').then(m => m.CreateReserve)},

];

