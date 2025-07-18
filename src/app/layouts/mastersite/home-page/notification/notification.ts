import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class Notification {
  showNotifications:boolean = false;
  toggleNotifications(){
    this.showNotifications=!this.showNotifications;
  }
}
