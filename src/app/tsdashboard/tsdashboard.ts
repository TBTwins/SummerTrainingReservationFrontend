import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Report } from "../report/report";
import { CardList } from '../card-list/card-list';


@Component({
  selector: 'app-tsdashboard',
  imports: [Report ,CardList],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
