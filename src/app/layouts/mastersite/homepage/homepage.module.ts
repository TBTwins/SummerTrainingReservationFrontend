import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomePageRoutingModule } from './homepage-routing.module';
import { TSdashboard } from './TSdashboard/tsdashboard';
import { SharedLayoutModule } from '../../shared-layout/shared-layout.module';


@NgModule({
  imports: [
    CommonModule,
    HomePageRoutingModule,
    TSdashboard,
    SharedLayoutModule
  ]

})
export class HomePageModule {}