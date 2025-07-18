



import { Component, inject } from '@angular/core';
import { DIALOG_DATA, DialogModule } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-modal',
  imports: [CommonModule, DialogModule],
  templateUrl: `./modal.html`,
  styleUrls: [`./modal.css`]
})
export class Modal {

}
