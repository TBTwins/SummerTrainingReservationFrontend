import { Component, signal } from '@angular/core';
import { ResUpcoming } from './res-upcoming/res-upcoming';


export type rreservationes = {
  id: number;
  title: string;
  date: Date;
  stock?: number;
};



@Component({
  selector: 'app-card-list',
  imports: [ResUpcoming],
  template: `
    <div class="card-container">


@for (rreservationes of reservation(); track rreservationes.id) {
      <app-res-upcoming [rreservationes]="rreservationes" />
      }

    </div>
  `,
  styles: `
  
.card-container {
  width: 100%;
  max-width: 1200px;
  height: 250px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap; /* ❌ disable wrapping */
  gap: 16px;
  justify-content: flex-start;
  align-items: flex-start;
  overflow-x: auto;
   /* ✅ scroll horizontally */
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  scroll-behavior: smooth;
  
}


  
  `
})
export class CardList {



 // adjust the path as needed

 reservation = signal<rreservationes[]>([
  { id: 1, title: 'أساسيات أنجولار', date: new Date('2025-07-01'), stock: 10 },
  { id: 2, title: 'أساسيات React', date: new Date('2025-06-15'), stock: 5 },
  { id: 3, title: 'دورة سريعة في Vue', date: new Date('2025-05-20') },
  { id: 4, title: 'احتراف Node.js', date: new Date('2025-07-10'), stock: 8 },
  { id: 6, title: 'الغوص العميق في Django', date: new Date('2025-06-25'), stock: 7 },
  { id: 7, title: 'بدء سريع مع Flask', date: new Date('2025-07-12'), stock: 4 },
  { id: 8, title: 'ASP.NET Core', date: new Date('2025-09-10'), stock: 9 },
  { id: 9, title: 'مقدمة في Java Spring', date: new Date('2025-08-15'), stock: 6 },
  { id: 10, title: 'كوتلن لأندرويد', date: new Date('2025-07-18'), stock: 5 },
  { id: 11, title: 'iOS مع Swift', date: new Date('2025-07-22'), stock: 11 },
  { id: 12, title: 'أساسيات DevOps', date: new Date('2025-08-30'), stock: 10 },
  { id: 13, title: 'Docker و Kubernetes', date: new Date('2025-09-12'), stock: 14 },
  { id: 14, title: 'مقدمة في التعلم الآلي', date: new Date('2025-06-05'), stock: 3 },
  { id: 15, title: 'الذكاء الاصطناعي مع TensorFlow', date: new Date('2025-06-28'), stock: 7 },
  { id: 16, title: 'علم البيانات مع R', date: new Date('2025-05-30'), stock: 6 },
  { id: 17, title: 'PHP للويب', date: new Date('2025-07-05'), stock: 8 },
  { id: 18, title: 'MySQL و PostgreSQL', date: new Date('2025-08-11'), stock: 9 },
  { id: 19, title: 'MongoDB عملياً', date: new Date('2025-07-27'), stock: 4 },
  { id: 20, title: 'واجهات GraphQL', date: new Date('2025-09-01'), stock: 5 },
]);
  









}
