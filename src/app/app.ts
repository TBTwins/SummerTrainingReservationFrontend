import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { loginComponent } from './login/loginComponent';
import { Table } from './table/table';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,loginComponent,Table],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'KAU-product';
}
