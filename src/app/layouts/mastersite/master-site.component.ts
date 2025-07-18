import { Component } from '@angular/core';
import { SharedLayoutComponent } from "../ui-common/shared-layout.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-mastersite',
  imports: [SharedLayoutComponent,RouterOutlet],
  templateUrl: './mastersite.html',
  styleUrl: './mastersite.css'
})
export class MastersiteComponent {

}
