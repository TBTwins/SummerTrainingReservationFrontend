import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Table } from '../../../shared/table/table'; // Adjust this path if needed

@Component({
  selector: 'app-room-mgmt',
  standalone: true,
  imports: [FormsModule, Table], 
  templateUrl: './build.html',
  styleUrls: ['./build.css']
})

export class RoomMgmtComponent {
  selectedBuilding = '';
  buildings = ['المبنى رقم 471', 'المبنى رقم 535', 'المبنى رقم 818'];

  tableColumns = [
    { field: 'id', header: 'الرقم' },
    { field: 'name', header: 'الاسم' },
    { field: 'date', header: 'تاريخ التسجيل' },
    { field: 'role', header: 'الدور الوظيفي' }
  ];

  rooms = [
    { id: '000123', name: 'عمر محمد', date: '08/12/24', role: 'مشرف مبنى' },
    { id: '000122', name: 'أحمد فهد', date: '07/11/24', role: 'مشرف مبنى' },
    { id: '000321', name: 'جميل ناصر', date: '17/05/24', role: 'عضو هيئة تدريس' },
    { id: '000231', name: 'خالد أحمد', date: '14/10/24', role: 'مسؤول دعم فني' },
    { id: '000221', name: 'محمد أحمد', date: '05/06/24', role: 'فني دعم' }
  ];

  addRoom() {
    alert('إضافة قاعة جديدة');
  }

  editRoom(row: any) {
    console.log('Edit Room:', row);
  }

  deleteRoom(row: any) {
    this.rooms = this.rooms.filter(r => r !== row);
  }

  downloadRoom(row: any) {
    console.log('Download for:', row);
  }
}
