import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  UserRoles:string[] = ['SystemManager','Technical'];
  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}
homepage(){
  this.router.navigate(['/TSdashboard']);
  }
logout(){
  this.router.navigate(['/']);
  }
}
