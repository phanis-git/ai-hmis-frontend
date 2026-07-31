import { Component, OnInit } from '@angular/core';
import { HmisModulesService, PharmacyItem } from '../services/hmis-modules.service';

@Component({
  selector: 'app-pharmacy',
  templateUrl: './pharmacy.component.html',
  styleUrls: ['./pharmacy.component.scss']
})
export class PharmacyComponent implements OnInit {
  items: PharmacyItem[] = [];

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getPharmacyItems().subscribe(data => this.items = data);
  }

  updateStock(id: string, currentStock: number) {
    const change = prompt('Enter new stock quantity:', currentStock.toString());
    if (change !== null) {
      const qty = parseInt(change, 10);
      if (!isNaN(qty)) {
        this.hmisService.updatePharmacyStock(id, qty);
      }
    }
  }
}
