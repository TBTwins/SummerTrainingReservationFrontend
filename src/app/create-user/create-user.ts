// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { UsersDataService, User } from '../users-data';

// @Component({
//   selector: 'app-create-user',
//   standalone: false,
//   imports: [ CommonModule, FormsModule ],
//   templateUrl: './create-user.html',
//   styleUrls: ['./create-user.css']
// })
// export class CreateUserComponent {
//   // حقول النموذج
//   id = '';
//   name = '';
//   mobile = '';
//   email = '';
//   profession = '';
//   roles: string[] = [];          // مصفوفة الأدوار المحددة

//   // قائمة الأدوار الممكنة
//   availableRoles = [
//     'مشرف مبنى',
//     'عضو هيئة تدريس',
//     'مسؤول دعم فني',
//     'فني دعم'
//   ];

//   constructor(private usersData: UsersDataService) {}

//   toggleRole(role: string) {
//     const idx = this.roles.indexOf(role);
//     if (idx < 0) {
//       this.roles.push(role);
//     } else {
//       this.roles.splice(idx, 1);
//     }
//   }

//   onSubmit() {
//     // تحقق من الملء
//     if (!this.id || !this.name || !this.mobile || !this.email ||
//         !this.profession || this.roles.length === 0) {
//       alert('جميع الحقول مطلوبة واختر دوراً واحداً على الأقل');
//       return;
//     }

//     // حساب تاريخ اليوم بصيغة dd/mm/yy
//     const now = new Date();
//     const dd = String(now.getDate()).padStart(2, '0');
//     const mm = String(now.getMonth() + 1).padStart(2, '0');
//     const yy = String(now.getFullYear()).slice(-2);
//     const registerDate = `${dd}/${mm}/${yy}`;

//     // بناء كائن المستخدم الجديد
//     const newUser: User = {
//       id: this.id,
//       name: this.name,
//       mobile: this.mobile,
//       email: this.email,
//       profession: this.profession,
//       role: [...this.roles],  // مصفوفة الأدوار
//       registerDate
//     };

//     // أضف عبر الخدمة
//     this.usersData.addUser(newUser);

//     // مسح الحقول
//     this.id = this.name = this.mobile = this.email = this.profession = '';
//     this.roles = [];
//   }
// }
