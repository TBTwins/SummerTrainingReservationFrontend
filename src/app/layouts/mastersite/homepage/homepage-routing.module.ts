import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { SharedLayoutComponent } from '../../shared-layout/shared-layout.component';
import { CreateNewRole } from '../RoleMgmt/create-new-role/create-new-role';


const routes: Routes = [
      {path:'',component: SharedLayoutComponent, children: [
        {path: '', component: TSdashboard},
        {path: 'cnr', component: CreateNewRole, pathMatch: 'full'},
      ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}