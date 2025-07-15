import { Component } from '@angular/core';
import { AppHeaderComponent } from './header/header';
import { AppFooterComponent } from './footer/footer';
import { AppSidebarComponent } from './sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({ // this is now required when using NgModule
  selector: 'app-shared-layout',
  templateUrl: './shared-layout.html',
  styleUrls: ['./shared-layout.css'],
  imports:[AppHeaderComponent,
    AppFooterComponent,
    AppSidebarComponent,RouterOutlet]})

export class SharedLayoutComponent {
  // Component logic here
}