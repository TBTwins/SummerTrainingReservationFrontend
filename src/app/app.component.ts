import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Splash } from "./splash/splash";
// import { Header } from './layouts/header/header';
// import { Footer } from './layouts/footer/footer';
// import { loginComponent } from './login/loginComponent';
// import { Table } from './table/table';
// import { ActionButton } from './action-button/action-button';
// import { Report } from './report/report';
// import { SearchBar } from './search-bar/search-bar';
// import { CreateUserComponent } from './create-user/create-user';
// import { ClassManagement } from './addClasses/addClasses';
// import { FormsModule } from '@angular/forms';

// import { Status } from './status/status';
// import { SharedLayoutModule } from "./layouts/shared-layout/shared-layout.module";
import { SharedLayoutComponent } from './layouts/shared-layout/shared-layout.component';
@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
    // imports: [RouterOutlet,Header,Footer,loginComponent,Table, Splash,ActionButton, Report,SearchBar,CreateUserComponent
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet]
})
export class AppComponent {
  protected title = 'KAU-product';
}
