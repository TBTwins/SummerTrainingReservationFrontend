// import { Component } from '@angular/core';
// // import { Sidebar } from '../layouts/sidebar/sidebar';
// // import { Header } from "../layouts/header/header";
// import { CommonModule } from '@angular/common';


// @Component({
//   selector: 'app-create-new-role',
//   imports: [CommonModule],
//   templateUrl: './create-new-role.html',
//   styleUrl: './create-new-role.css'
// })
// export class CreateNewRole {
//   showOptions = false;

//   allOptions:string[]= ['Test1','Test2','Test3','Test4','Test1','Test2','Test3','Test4','Test1','Test2','Test3','Test4','Test1','Test2','Test3','Test4','Test1','Test2','Test3','Test4'];
//   selectedOptions:string[]= [];

//   toggleOptions(){
//     this.showOptions = !this.showOptions
//   }

//   toggleSelection(option: string): void {
//     const index = this.selectedOptions.indexOf(option);
//     if (index === -1) {
//       this.selectedOptions.push(option);
//     } else {
//       this.selectedOptions.splice(index, 1);
//     }
//   }

//     isSelected(option: string): boolean {
//     return this.selectedOptions.includes(option);
//   }
  
//   getSelectedLabel(): string {
//       if (this.selectedOptions.length === 0) {
//        return 'اختر خيارات';
//       }  
//       return this.selectedOptions.join(' | ');
//   }

// }
