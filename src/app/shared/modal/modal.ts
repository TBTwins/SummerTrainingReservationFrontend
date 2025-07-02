



import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogModule } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, DialogModule],
  template: `
    <h2>Favorite Animal</h2>
    <div style="width: 100%; background-color: #f0f0f0; padding: 1rem;">
    <p> work work work work</p>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      background: white;
      padding: 20px;
      border-radius: 8px;
      width: 100%;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    }
  `]
})
export class Modal {

}
