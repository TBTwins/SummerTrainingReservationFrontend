import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Report } from "../report/report";

import { CommonModule } from '@angular/common';
import { Notification } from '../notification/notification';
import { Sidebar } from '../sidebar/sidebar';
import { report } from 'node:process';

@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule ,Notification,Sidebar],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
