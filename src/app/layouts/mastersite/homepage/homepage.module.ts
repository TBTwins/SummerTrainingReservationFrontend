import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomePageRoutingModule } from './homepage-routing.module';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { SharedLayoutModule } from '../../shared-layout/shared-layout.module';
import { ActionButton } from './action-button/action-button';
import { Notification } from './notification/notification';


@NgModule({
  imports: [
    CommonModule,
    HomePageRoutingModule,
    TSdashboard,
    SharedLayoutModule,
    Notification,
    ActionButton
  ]

})
export class HomePageModule {}