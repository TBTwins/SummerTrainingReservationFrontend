import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Report } from './report/report';
import { SearchBar } from './search-bar/search-bar';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Report,SearchBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'KAU-product';
}
