import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']
})
export class Table implements OnInit {
  // نص البحث
  searchText: string = '';
  // التحكم بإظهار/إخفاء قائمة الفلترة
  showRoleFilter: boolean = false;
  // الدور المختار
  selectedRole: string = '';
  // قائمة الأدوار
  roles: string[] = [
    'مشرف مبنى',
    'عضو هيئة تدريس',
    'مسؤول دعم فني',
    'فني دعم'
  ];

  // بيانات للتجربة
  users = [
    { id: '000123', name: 'عمر محمد',   registerDate: '08/12/24', role: 'مشرف مبنى'       },
    { id: '000122', name: 'أحمد فهد',   registerDate: '07/11/24', role: 'مشرف مبنى'       },
    { id: '000321', name: 'جميل ناصر',  registerDate: '17/05/24', role: 'عضو هيئة تدريس' },
    { id: '000231', name: 'خالد أحمد',  registerDate: '14/10/24', role: 'مسؤول دعم فني'  },
    { id: '000221', name: 'محمد أحمد',  registerDate: '05/06/24', role: 'فني دعم'         }
  ];

  ngOnInit(): void {
    // لاحقاً: this.userService.getUsers().subscribe(data => this.users = data);
  }

  // تظهر أو تخفي القائمة المنسدلة للفلترة حسب الدور
  toggleRoleFilter() {
    this.showRoleFilter = !this.showRoleFilter;
  }

  // تعيد قائمة المستخدمين بعد تطبيق البحث والفلترة حسب الدور
  get filteredUsers() {
    const txt = this.searchText.trim().toLowerCase();
    return this.users.filter(u => {
      const matchText =
        u.name.toLowerCase().includes(txt) ||
        u.id.includes(txt) ||
        u.role.toLowerCase().includes(txt) ||
        u.registerDate.includes(txt);
      const matchRole = this.selectedRole
        ? u.role === this.selectedRole
        : true;
      return matchText && matchRole;
    });
  }

  // تحسب الحروف الأولى للافتار
  getInitials(name: string): string {
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  }

  editUser(user: any): void {
    console.log('Edit user:', user);
  }

  deleteUser(user: any): void {
    console.log('Delete user:', user);
  }
}
