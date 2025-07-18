import { Component } from '@angular/core';
import { CardList } from '../../../../shared/card-list/card-list';
import { Table } from "../../../../shared/table/table";
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-reserve-page',
  // imports: [CardList],
  templateUrl: './reserve-page.html',
  styleUrl: './reserve-page.css',
  imports: [Table]
})
export class ReservePage {
  constructor(private router: Router, private route: ActivatedRoute) {}

newReserv() {
  this.router.navigate(['book'], { relativeTo: this.route });
}
}
