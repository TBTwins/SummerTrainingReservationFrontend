import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: false,
  selector: 'app-class-management',
  // imports: [FormsModule,CommonModule],
  templateUrl: './addClasses.html',
  styleUrl: './addClasses.css'
})
export class ClassManagement {
  selectedAction ='';
  selectedBuilding ='';
  successMessage = '';
  isSubmitted = false;

  handleRequest() {
  this.successMessage = 'تم إرسال الطلب، سيتم إشعارك في حال تم التنفيذ...';
  setTimeout(() => {
    this.successMessage = '';
  }, 2500);
}

}
