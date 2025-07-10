import { Component } from '@angular/core';

@Component({
    standalone: false,  // this is now required when using NgModule

  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class AppHeaderComponent {
  // Component logic here
}