import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Splash } from "./splash/splash";
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { loginComponent } from './login/loginComponent';
import { Table } from './table/table';
import { ActionButton } from './action-button/action-button';
import { Report } from './report/report';
import { SearchBar } from './search-bar/search-bar';
import { Status } from './status/status';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,loginComponent,Table, Splash,ActionButton, Report,SearchBar,Status],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'KAU-product';
}
