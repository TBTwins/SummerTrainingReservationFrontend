// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// import { UsersDataService, User } from '../users-data';

// @Component({
//   selector: 'app-table',
//   standalone: false,
//   imports: [
//     CommonModule,
//     FormsModule
//   ],
//   templateUrl: './table.html',
//   styleUrls: ['./table.css']
// })
// export class Table implements OnInit {
//   searchText = '';
//   showRoleFilter = false;
//   selectedRole = '';
//   roles = ['مشرف مبنى', 'عضو هيئة تدريس', 'مسؤول دعم فني', 'فني دعم'];

//   users: User[] = [];

//   showDeleteConfirm = false;
//   userToDelete: User | null = null;

//   showEditModal = false;
//   userToEdit: User | null = null;
//   editRoles: string[] = []; // ← مصفوفة الأدوار المعدلة

//   constructor(private usersData: UsersDataService) {}

//   ngOnInit(): void {
//     this.usersData.users$.subscribe(list => this.users = list);
//   }

//   toggleRoleFilter() {
//     this.showRoleFilter = !this.showRoleFilter;
//   }

//   get filteredUsers(): User[] {
//     const txt = this.searchText.trim().toLowerCase();
//     return this.users.filter(u => {
//       const firstName = u.name.split(' ')[0].toLowerCase();
//       const nameMatches = !txt || firstName.startsWith(txt);
//       const roleMatches = this.selectedRole
//         ? u.role.includes(this.selectedRole)
//         : true;
//       return nameMatches && roleMatches;
//     });
//   }

//   getInitials(name: string): string {
//     return name.split(' ').map(p => p.charAt(0)).join('').toUpperCase();
//   }

//   openDeleteConfirm(user: User) {
//     this.userToDelete = user;
//     this.showDeleteConfirm = true;
//   }

//   confirmDelete() {
//     if (this.userToDelete) {
//       this.usersData.deleteUser(this.userToDelete.id);
//     }
//     this.cancelDelete();
//   }

//   cancelDelete() {
//     this.showDeleteConfirm = false;
//     this.userToDelete = null;
//   }

//   openEdit(user: User) {
//     this.userToEdit = { ...user };
//     this.editRoles = [...user.role]; // ← نسخ الأدوار كمصفوفة
//     this.showEditModal = true;
//   }

//   saveEdit() {
//     if (!Array.isArray(this.editRoles) || this.editRoles.length === 0) {
//       alert('اختر دور واحد على الأقل');
//       return;
//     }

//     const allValid = this.editRoles.every(r => this.roles.includes(r));
//     if (!allValid) {
//       alert('الدور غير صالح! اختر دور موجود.');
//       return;
//     }

//     if (this.userToEdit) {
//       const updated: User = {
//         ...this.userToEdit,
//         role: this.editRoles
//       };
//       this.usersData.updateUser(updated);
//     }

//     this.cancelEdit();
//   }

//   cancelEdit() {
//     this.showEditModal = false;
//     this.userToEdit = null;
//     this.editRoles = [];
//   }

//   addUser(user: User) {
//     const d = new Date();
//     const dd = String(d.getDate()).padStart(2, '0');
//     const mm = String(d.getMonth() + 1).padStart(2, '0');
//     const yy = String(d.getFullYear()).slice(-2);
//     const registerDate = `${dd}/${mm}/${yy}`;

//     this.usersData.addUser({
//       ...user,
//       registerDate
//     });
//   }

//  toggleRole(role: string) {
//   const index = this.editRoles.indexOf(role);
//   if (index > -1) {
//     this.editRoles.splice(index, 1); // احذف الدور
//   } else {
//     this.editRoles.push(role);       // أضف الدور
//   }
// }


// }
