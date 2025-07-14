import { Component } from '@angular/core';

import { Router } from '@angular/router';
@Component({
    standalone: false,  // this is now required when using NgModule
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class AppHeaderComponent {
  // Component logic here


  constructor(private router:Router){}
  
  logout(){
    this.router.navigate(['/']);
  }
}