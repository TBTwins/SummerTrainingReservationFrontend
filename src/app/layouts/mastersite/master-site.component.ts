import { Component } from '@angular/core';
import { UiCommon } from "../ui-common/ui-common";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-master-site',
  imports: [UiCommon,RouterOutlet],
  templateUrl: './master-site.html',
  styleUrl: './master-site.css'
})
export class MasterSiteComponent {

}
