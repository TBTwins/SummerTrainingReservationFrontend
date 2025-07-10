import { Component } from '@angular/core';

@Component({
    standalone: false,  // this is now required when using NgModule

  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class AppFooterComponent {
  // Component logic here
}