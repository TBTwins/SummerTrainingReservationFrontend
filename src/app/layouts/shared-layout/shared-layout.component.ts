import { Component } from '@angular/core';

@Component({
 standalone: false,  // this is now required when using NgModule
  selector: 'app-shared-layout',
  templateUrl: './shared-layout.html',
  styleUrls: ['./shared-layout.css']
})
export class SharedLayoutComponent {
  // Component logic here
}