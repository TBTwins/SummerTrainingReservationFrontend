import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: string;
  name: string;
  mobile?: string;
  email?: string;
  profession?: string;
    role: string[]; 
  registerDate?: string;
}

const LOCAL_STORAGE_KEY = 'users_data';

@Injectable({ providedIn: 'root' })
export class UsersDataService {
  private usersSubject = new BehaviorSubject<User[]>(this.loadUsers());
  users$ = this.usersSubject.asObservable();

  /** ترجع القيمة الحالية */
  get currentUsers(): User[] {
    return this.usersSubject.value;
  }

  /** إضافة مستخدم جديد */
  addUser(user: User) {
    const updated = [...this.currentUsers, user];
    this.usersSubject.next(updated);
    this.saveUsers(updated);
  }

  /** حذف مستخدم */
  deleteUser(id: string) {
    const updated = this.currentUsers.filter(u => u.id !== id);
    this.usersSubject.next(updated);
    this.saveUsers(updated);
  }

  /** تعديل مستخدم */
  updateUser(updatedUser: User) {
    const updated = this.currentUsers.map(u =>
      u.id === updatedUser.id ? { ...u, ...updatedUser } : u
    );
    this.usersSubject.next(updated);
    this.saveUsers(updated);
  }

  /** تحميل من localStorage أو fallback */
private loadUsers(): User[] {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        // ✅ نحول role إلى مصفوفة إذا كانت string
        for (const user of parsed) {
          if (typeof user.role === 'string') {
            user.role = [user.role];
          }
        }

        return parsed;
      } catch {
        return [];
      }
    }
  }

  return [
    {
      id: '000123',
      name: 'عمر محمد',
      mobile: '',
      email: '',
      profession: '',
      role: ['مشرف مبنى'],
      registerDate: '2024/12/08'
    },
    // باقي البيانات…
  ];
}



  /** حفظ في localStorage */
 private saveUsers(users: User[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));
  }
}

}
