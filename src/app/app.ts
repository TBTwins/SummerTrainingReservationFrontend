import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Splash } from "./splash/splash";
import { Footer } from "./footer/footer";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Splash, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'KAU-product';
}
