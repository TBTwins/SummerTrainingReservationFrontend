import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Report } from "../report/report";
import { CardList } from '../card-list/card-list';

import { CommonModule } from '@angular/common';
import { Notification } from '../notification/notification';
import { report } from 'node:process';
import { ActionButton } from '../action-button/action-button';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";


@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule, CardList, Notification, Sidebar, Report, ActionButton, Header, Footer],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
