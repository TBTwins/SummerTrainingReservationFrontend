import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedLayoutComponent } from '../../shared-layout/shared-layout.component';
import { CreateReserve } from './create-reserve/create-reserve';


const routes: Routes = [
      {path:'',component: SharedLayoutComponent, children: [
        {path: '', component: CreateReserve},
      ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReserveRoutingModule {}