import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedLayoutComponent } from './shared-layout.component';
import { AppHeaderComponent } from './header/header';
import { AppFooterComponent } from './footer/footer';
import { AppSidebarComponent } from './sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@NgModule({
  declarations: [
    SharedLayoutComponent,
    AppHeaderComponent,
    AppFooterComponent,
    AppSidebarComponent
  ],
  imports: [
    CommonModule,RouterOutlet
  ],
  exports: [
    SharedLayoutComponent,
  ]
})
export class SharedLayoutModule { }