import { Routes } from '@angular/router';
import { SharedLayoutComponent } from './layouts/shared-layout/shared-layout.component';
import { loginComponent } from './layouts/auth/login/loginComponent';
// import { TSdashboard } from './tsdashboard/tsdashboard';
// import { SearchBar } from './search-bar/search-bar';
// import { Splash } from './splash/splash';
// import { Table } from './table/table';
import { ActionButton } from './layouts/mastersite/homepage/action-button/action-button';
import { Nawaftest } from './layouts/shared-layout/nawaftest/nawaftest';
// import { CardList } from './card-list/card-list';
// import { CreateNewRole } from './create-new-role/create-new-role';
// import { Header } from './layouts/header/header';
// import { ClassManagement } from './addClasses/addClasses';
// import { Reserve } from './reserve/reserve';
// import { Status } from './status/status';
// import { TestViewSaeed } from './test-view-saeed/test-view-saeed';
//import { Appointments } from './appointments/appointments';

export const routes: Routes = [
  //   {
  //   path: '',
  //   component: SharedLayoutComponent,
  //   children: [
  //     { path: '', component: Nawaftest }
  //     // other child routes here
  //   ]
  // },
  {
    path:'',
    loadChildren: () => import('./layouts/auth/login.module').then(m => m.LoginModule),
  },  
  {
    path:'mastersite',
    loadChildren: () => import('./layouts/mastersite/homepage/homepage.module').then(m => m.HomePageModule),
  }
  
    // {path:'login', component: loginComponent},
    // {path: 'splash', component:Splash},
    // {path: 'TSdashboard', component:TSdashboard},
    // {path: 'searchv1', component:SearchBar},
    // {path: 'table', component:Table},
    // {path: 'actionbutton', component:ActionButton},,
    // {path: 'addClasses', component:ClassManagement},
    // {path: 'status', component:Status},
    // {path: 'cards' , component: CardList , pathMatch: 'full'},
    // {path: 'createnewrole',component:CreateNewRole, pathMatch: 'full'},
    // { path: 'reserve', component: Reserve },
    // {path:'', redirectTo:'splash', pathMatch:'full'},
    // {path: 'ShowUsers', component:Table},
    // {path: 'testsaeed', component:TestViewSaeed},
    // //{path: 'appointmets', component: Appointments}
];

