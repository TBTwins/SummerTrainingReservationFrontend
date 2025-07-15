import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedLayoutComponent } from '../../shared-layout/shared-layout.component';
import { TSdashboard } from './tsdashboard/tsdashboard';
import { ActionButton } from "./action-button/action-button";
import { Notification } from './notification/notification';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [TSdashboard, ActionButton,Notification],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css']
})
export class HomePageComponent {}
