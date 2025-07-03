import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Splash } from "./splash/splash";
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { loginComponent } from './login/loginComponent';
import { Table } from './table/table';
import { CreateUserComponent } from './create-user/create-user';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,loginComponent,Table, Splash,CreateUserComponent

  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'KAU-product';
}
