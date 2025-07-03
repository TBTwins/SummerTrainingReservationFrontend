import { Routes } from '@angular/router';
import { loginComponent } from './login/loginComponent';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { Splash } from './splash/splash';
import { Table } from './table/table';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path:'', redirectTo:'splash', pathMatch:'full'},
    {path:'login', component: loginComponent},
    {path: 'splash', component:Splash},
    {path: 'TSdashboard', component:TSdashboard},
    {path: 'ShowUsers', component:Table},
    //{path: 'appointmets', component: Appointments}
];
