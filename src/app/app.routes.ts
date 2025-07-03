import { Routes } from '@angular/router';
import { loginComponent } from './login/loginComponent';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { Splash } from './splash/splash';
import { Table } from './table/table';
import { ActionButton } from './action-button/action-button';
import { CardList } from './card-list/card-list';
import { Header } from './header/header';
import { ClassManagement } from './addClasses/addClasses';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path:'', redirectTo:'splash', pathMatch:'full'},
    {path:'login', component: loginComponent},
    {path: 'splash', component:Splash},
    {path: 'TSdashboard', component:TSdashboard},
    {path: 'table', component:Table},
    {path: 'actionbutton', component:ActionButton},
    {path: 'header', component:Header},
    {path: 'addClasses', component:ClassManagement},
    {path: 'cards' , component: CardList , pathMatch: 'full'}
  ,
    //{path: 'appointmets', component: Appointments}
];
