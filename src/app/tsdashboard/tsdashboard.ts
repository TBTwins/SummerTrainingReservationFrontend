import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tsdashboard',
  imports: [],
  templateUrl: './tsdashboard.html',
  styleUrl: './tsdashboard.css'
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

}
