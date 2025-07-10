



// import { Component, inject } from '@angular/core';
// import { DIALOG_DATA, DialogModule } from '@angular/cdk/dialog';
// import { CommonModule } from '@angular/common';



// @Component({
//   selector: 'app-modal',
//   standalone: false,
//   imports: [CommonModule, DialogModule],
//   template: `
//   <div class="reservation-grid" dir="rtl">



//  <!-- Right side: Building info + actions -->
//   <div class="building-info">
//     <div class="icon-title">
//       <!-- <img src="🕒" alt="icon" class="icon" /> -->
//       <div> 
//         <h3>Building 535</h3>
//         <p>موعد الحجز: 21/07/2026 - 08:00am</p>
//       </div>
//     </div>

// <div class="button-group">
//     <button class="action-button">موقع المبنى</button>
//     <button class="action-button outline">تواصل مع مشرف المبنى</button>
//     </div>

//   </div>





//   <!-- Left side: Arabic reservation details -->
//   <div class="details">
//     <p>● القاعة: 210</p>
//     <p>● بداية مدة الحجز: 08:00am</p>
//     <p>● نهاية مدة الحجز: 11:00am</p>
//     <p>● مدة الحجز: 3 ساعات</p>
//     <p>● نوع الحجز: اختبار</p>
//     <p>● رمز المادة: CPIT-333</p>
//     <p>● عدد المقاعد: 58</p>
//     <p>● نوع المباشرة: دعم فني و مراقبين</p>
//   </div>

 
// </div>


//   `,
//   styles: [`
//     :host {
//       display: block;
//       width: 60vw;
//       height: 60vh;
//       background: transparent;
//       // border-radius: 12px;
//       // box-shadow: 0 4px 20px rgba(0,0,0,0.25);
//       // padding: 20px;
//       // box-sizing: border-box;
      
//     }
// .reservation-grid {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   grid-template-rows: repeat(8, 1fr);
//   gap: 20px;
//   padding: 20px;
//   width: 50vw;
//   height: 45vh;
//   background: #ffffff;
  
//   border: 3px solid #ccc;
//   border-radius: 12px;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.1);
//   max-width: 900px;
//   margin: 0 auto;
//   font-family: 'Segoe UI', sans-serif;
//   direction: rtl;
// }

// .details p {
//   font-size: 16px;
//   margin: 8px 0;
//   grid-column: 2;
//       margin-right: 10px;


//   /* remove display: grid */
// }

// .building-info {
//   display: flex;            /* use flex, not grid */
//   flex-direction: column;
//   align-items: flex-start;
//   justify-content: flex-start;
//   gap: 10px;
//   grid-column: 1 ;           /* add missing semicolon */
//     border-left: 1px solid #ddd
// }

// .icon-title {
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 10px;
// }

// .icon {
//   font-size: 36px;
//   width: 40px;
//   height: 40px;
//   display: inline-block;
// }

// .building-info h3 {
//   margin: 0;
//   font-size: 20px;
//   font-weight: bold;
// }

// .building-info p {
//   margin: 4px 0;
//   color: #444;
// }

// .action-button {
//   background-color: #11644e;
//   color: white;
//   border: none;
//   border-radius: 6px;
//   padding: 10px 20px;
//   font-size: 14px;
//   cursor: pointer;
//   width: 100%;
//   max-width: 220px;

// }

// .action-button.outline {
//   background-color: transparent;
//   border: 2px solid #11644e;
//   color: #11644e;
// }
// .action-button:hover {
//   background-color: #0e553f; /* Darker shade for hover */
// }

// .action-button.outline:hover {
//   background-color: #11644e;
//   color: white;
// }



// .button-group {
//   margin-top: 45px; /* or whatever spacing you need */
//     margin-right: 55px;
//   display: flex;
//   flex-direction: column;
//   gap: 10px; /* space between the two buttons */
// }


//   `]
// })
// export class Modal {

// }
