import { Component } from '@angular/core';
import { SharedLayoutComponent } from "../shared-layout/shared-layout.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-mastersite',
  imports: [SharedLayoutComponent,RouterOutlet],
  templateUrl: './mastersite.html',
  styleUrl: './mastersite.css'
})
export class MastersiteComponent {

}
