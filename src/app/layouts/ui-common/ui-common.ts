import { Component } from '@angular/core';
import { AppHeaderComponent } from './header/header';
import { AppFooterComponent } from './footer/footer';
import { AppSidebarComponent } from './sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({ // this is now required when using NgModule
  selector: 'app-ui-common',
  templateUrl: './ui-common.html',
  styleUrls: ['./ui-common.css'],
  imports:[AppHeaderComponent,
    AppFooterComponent,
    AppSidebarComponent,RouterOutlet]})

export class UiCommonComponent {
  // Component logic here
}
