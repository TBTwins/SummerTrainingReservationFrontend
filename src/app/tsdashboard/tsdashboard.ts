import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Report } from "../report/report";
import { CardList } from '../card-list/card-list';

import { CommonModule } from '@angular/common';
import { Notification } from '../notification/notification';
import { Sidebar } from '../sidebar/sidebar';
import { report } from 'node:process';
import { Report } from '../report/report';

@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule , CardList,Notification,Sidebar],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
