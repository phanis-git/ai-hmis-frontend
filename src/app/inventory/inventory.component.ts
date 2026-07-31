import { Component, OnInit } from '@angular/core';
import { HmisModulesService, InventoryItem } from '../services/hmis-modules.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent implements OnInit {
  items: InventoryItem[] = [];

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getInventoryItems().subscribe(data => this.items = data);
  }

  updateQty(id: string, currentQty: number) {
    const change = prompt('Enter new stock quantity:', currentQty.toString());
    if (change !== null) {
      const qty = parseInt(change, 10);
      if (!isNaN(qty)) {
        this.hmisService.updateInventoryQuantity(id, qty);
      }
    }
  }
}
