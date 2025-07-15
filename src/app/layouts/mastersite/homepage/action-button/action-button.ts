import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-action-button',
  imports: [CommonModule],
  templateUrl: './action-button.html',
  styleUrl: './action-button.css'
})
export class ActionButton {
  UserRoles:string[] = ['Instructor'];

  constructor(private router: Router) {}
  
  Reserve(){
    this.router.navigate(['mastersite/reservation-management/book']);
  }

}
