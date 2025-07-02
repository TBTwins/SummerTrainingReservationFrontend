import { Component, inject, input, signal } from '@angular/core';
import { rreservationes } from '../card-list';
import { CommonModule } from '@angular/common';
import { Modal } from "../../shared/modal/modal";
import {Dialog, DIALOG_DATA, DialogModule} from '@angular/cdk/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';





@Component({
  selector: 'app-res-upcoming',
  imports: [CommonModule, ],

  template: `
    
  <div class="card" style="width: 16em;" dir="rtl">
  <div class="card-body p-2">
    <h5 class="card-title fs-6">{{ rreservationes().title }}</h5>
    <h6 class="card-subtitle mb-2 text-muted fs-7">
      {{ rreservationes().date | date: 'yyyy/MM/dd HH:mm' }}
    </h6>

    <p class="card-text fs-7">
      Some quick example text to build on the card title and make up the bulk of the card’s content.
    </p>

    <div class="d-flex justify-content-between gap-2">
      <button type="button" class="btn btn-outline-info btn-sm flex-grow-1 " (click)="openModal()">
        تفاصيل الحجز
      </button>
      
      <button type="button" class="btn btn-outline-success btn-sm flex-grow-1 fs-9">
        تعديل الحجز
      </button>
      
    </div>
    
  </div>
 
</div>
























  `
  
  
  ,
  styles: `
  .custom-small-text {
  font-size: 0.75rem; /* smaller font */
}
  .tags{
    
  }
  
  
  
  
  `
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
    
    

