import { Component, inject, input, signal } from '@angular/core';

import { CommonModule } from '@angular/common';
import {Dialog, DIALOG_DATA, DialogModule} from '@angular/cdk/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { rreservationes } from '../../../layouts/shared-layout/test-view-saeed/test-view-saeed';
import { Modal } from '../../modal/modal';


@Component({
  selector: 'app-res-upcoming',
  imports: [CommonModule, ],
  templateUrl:'./res-upcoming.html',
  styleUrl: './res-upcoming.css'
})
export class ResUpcoming {
edit() {
throw new Error('Method not implemented.');
}
view() {
throw new Error('Method not implemented.');
}



  rreservationes = input.required<rreservationes>();


  private dialog = inject(Dialog)
  protected openModal(){
    this.dialog.open(Modal, {
      minWidth: '300px',
     
    })
  }
}
    
    

