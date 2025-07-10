// import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-status',
//   standalone: false,
//   imports: [CommonModule],
//   templateUrl: './status.html',
//   styleUrls: ['./status.css']
// })
// export class Status implements OnChanges {
//   @Input() visible = true;
//   @Input() type: 'loading' | 'success' | 'error' = 'error';

//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['visible']?.currentValue) {
//       setTimeout(() => this.visible = false, 3000);
//     }
//   }
// }