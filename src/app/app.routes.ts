import { Routes } from '@angular/router';
import { loginComponent } from './login/loginComponent';
import { TSdashboard } from './tsdashboard/tsdashboard';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path:'', component: loginComponent},
    {path: 'TSdashboard', component:TSdashboard},
    //{path: 'appointmets', component: Appointments}
];
