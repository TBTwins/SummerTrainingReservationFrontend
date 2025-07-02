import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Report } from "../report/report";
import { CardList } from '../card-list/card-list';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule , CardList],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  UserRoles:string[] = ['SystemManager','Technical'];
  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

logout(){
  this.router.navigate(['/']);
  }

}
