import { Routes } from '@angular/router';
import { loginComponent } from './login/loginComponent';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { Splash } from './splash/splash';
import { CardList } from './card-list/card-list';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path:'', redirectTo:'splash', pathMatch:'full'},
    {path:'login', component: loginComponent},
    {path: 'splash', component:Splash},
    {path: 'TSdashboard', component:TSdashboard},
     {path: 'cards' , component: CardList , pathMatch: 'full'}
  ,
    //{path: 'appointmets', component: Appointments}
];
