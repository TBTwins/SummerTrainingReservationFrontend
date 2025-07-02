import { Routes } from '@angular/router';
import { loginComponent } from './login/loginComponent';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { SearchBar } from './search-bar/search-bar';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path:'', component: loginComponent},
    {path: 'TSdashboard', component:TSdashboard},
       {path: 'searchv1', component:SearchBar},
    //{path: 'appointmets', component: Appointments}
];
