import { Component, OnInit } from '@angular/core';
import { HmisModulesService, BillRecord } from '../services/hmis-modules.service';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss']
})
export class BillingComponent implements OnInit {
  bills: BillRecord[] = [];
  newBill = { patientName: '', module: 'OPD' as const, amount: 0, status: 'Unpaid' as const };

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getBillRecords().subscribe(data => this.bills = data);
  }

  addBill() {
    if (!this.newBill.patientName || this.newBill.amount <= 0) return;
    this.hmisService.addBillRecord(this.newBill);
    this.newBill = { patientName: '', module: 'OPD', amount: 0, status: 'Unpaid' };
  }
}
