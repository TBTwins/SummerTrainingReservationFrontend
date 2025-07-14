import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { Notification } from '../notification/notification';
import { ActionButton } from '../action-button/action-button';
import { CardList } from '../../../../shared/card-list/card-list';
import { SharedLayoutModule } from '../../../shared-layout/shared-layout.module';

export type rreservationes = {
  id: number;
  title: string;
  date: Date;
  stock?: number;
};

@Component({
  selector: 'app-tsdashboard',
  imports: [CommonModule, Notification, ActionButton,CardList,SharedLayoutModule],
  templateUrl: './tsdashboard.html',
  styleUrls: ['./tsdashboard.css']
})
export class TSdashboard {

  constructor(private router:Router){}
  
assign(){
this.router.navigate(['/appointmets']);
}

reservation = signal<rreservationes[]>([
  {
    id: 1,
    title: 'أساسيات أنجولار',
    date: new Date('2025-07-01'),
    stock: 10,
  },
  { id: 2, title: 'أساسيات React', date: new Date('2025-06-15'), stock: 5 },
  { id: 3, title: 'دورة سريعة في Vue', date: new Date('2025-05-20') },
  { id: 4, title: 'احتراف Node.js', date: new Date('2025-07-10'), stock: 8 },
  {
    id: 6,
    title: 'الغوص العميق في Django',
    date: new Date('2025-06-25'),
    stock: 7,
  },
  {
    id: 7,
    title: 'بدء سريع مع Flask',
    date: new Date('2025-07-12'),
    stock: 4,
  }
])

}
