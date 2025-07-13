import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TSdashboard } from './tsdashboard/tsdashboard';


const routes: Routes = [
    {path: '', component: TSdashboard}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}