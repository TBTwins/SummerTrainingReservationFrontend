import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { Notification } from '../notification/notification';
import { ActionButton } from '../action-button/action-button';
import { SharedLayoutModule } from '../../../shared-layout/shared-layout.module';


@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule, Notification, ActionButton, SharedLayoutModule],
  templateUrl: './tsdashboard.html',
  styleUrls: ['./tsdashboard.css']
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
