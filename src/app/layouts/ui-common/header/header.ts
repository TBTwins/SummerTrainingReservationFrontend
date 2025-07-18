import { Component } from '@angular/core';

import { Router } from '@angular/router';
@Component({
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