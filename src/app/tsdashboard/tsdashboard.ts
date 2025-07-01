import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule],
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
