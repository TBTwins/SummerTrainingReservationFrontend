import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
// import {NgOptimizedImage} from '@angular/common';


@Component({ 
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  imports: [
RouterLink,
  ],
  styleUrls: ['./sidebar.css'] // <-- Changed to styleUrls (plural)
})
export class AppSidebarComponent {
  UserRoles:string[] = ['SystemManager','Technical','Instructor','TechnicalManager'];
  sidebarOpen = false;

  constructor(private router:Router){}

  // assign(){
  //   this.router.navigate(['mastersite/appointmets']);
  // }
  // homepage(){
  //   this.router.navigate(['/mastersite']);
  // }
  // Reserve(){
  //   this.router.navigate(['mastersite/reservation-management']);
  // }
  // UserMgmt(){
  //   this.router.navigate(['mastersite/user-management']);
  // }
  // Requests(){
  //   this.router.navigate(['mastersite/request-management']);
  // }
  toggleSidebar() {
   this.sidebarOpen = !this.sidebarOpen;
  if (this.sidebarOpen) {
    document.body.classList.add('sidebar-open');
  } else {
    document.body.classList.remove('sidebar-open');
  }
  }
}
