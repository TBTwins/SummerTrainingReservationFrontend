// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';


// @Component({
//   selector: 'app-reserve',
//   standalone: false,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './reserve.html',
//   styleUrl: './reserve.css'
// })
// export class Reserve {

//   showLeftSection!: boolean;
//   studentCount: number = 0;

//   errorMessages: { [key: string]: string } = {
//     reservationType: '',
//     selectedDate: '',
//     startTime: '',
//     endTime: '',
//     studentCount: '',
//     gender: '',
//     selectedTestType: '',
//     justification: ''
//   };
  
//   selectedTestType: string = '';
//   reservationType: string = '';
//   justification: string = '';
//   selectedDate: string = '';
//   startTime: string = '';
//   endTime: string = '';
//   gender: string = '';

//   buildingList = [
//   {
//     number: '471',
//     expanded: false,
//     rooms: ['101', '102', '103']
//   },
//   {
//     number: '535',
//     expanded: false,
//     rooms: ['201', '202']
//   },
//   {
//     number: '312',
//     expanded: false,
//     rooms: ['301', '302', '303', '304']
//   },
//   {
//     number: '56',
//     expanded: false,
//     rooms: ['401', '402']
//   }
// ];

// toggleBuilding(building: any) {
//   building.expanded = !building.expanded;
// }


//   constructor(private router: Router) { }

//   resetErrors() {
//     for (let key in this.errorMessages) {
//       this.errorMessages[key] = '';
//     }
//   }

//   showRoomSelection() {
//     this.resetErrors(); // reset all previous messages

//     let isValid = true;

//     if (!this.reservationType) {
//       this.errorMessages['reservationType'] = 'يرجى اختيار نوع الحجز';
//       isValid = false;
//     }

//     if (!this.selectedDate) {
//       this.errorMessages['selectedDate'] = 'يرجى اختيار التاريخ';
//       isValid = false;
//     }

//     if (!this.startTime || !this.endTime) {
//       this.errorMessages['startTime'] = 'يرجى إدخال وقت البداية والنهاية';
//       isValid = false;
//     }

//     if (!this.studentCount || this.studentCount <= 0) {
//       this.errorMessages['studentCount'] = 'يرجى إدخال عدد طلاب صحيح';
//       isValid = false;
//     }

//     if (!this.gender) {
//       this.errorMessages['gender'] = 'يرجى اختيار الشطر';
//       isValid = false;
//     }

//     if (this.reservationType === 'اختبار' && !this.selectedTestType) {
//       this.errorMessages['selectedTestType'] = 'يرجى اختيار نوع الاختبار';
//       isValid = false;
//     }

//     if (this.reservationType === 'عام' && !this.justification.trim()) {
//       this.errorMessages['justification'] = 'يرجى إدخال مصوغات الحجز';
//       isValid = false;
//     }

//     this.showLeftSection = isValid;
//   }
// }