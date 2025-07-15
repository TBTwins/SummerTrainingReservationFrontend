import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomePageRoutingModule } from './homepage-routing.module';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { SharedLayoutComponent } from '../../shared-layout/shared-layout.component';


@NgModule({
  imports: [
    CommonModule,
    HomePageRoutingModule,
    TSdashboard,
    SharedLayoutComponent
  ]

})
export class HomePageModule {}