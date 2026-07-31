import { Component, OnInit } from '@angular/core';
import { HmisModulesService } from '../services/hmis-modules.service';
import { AppointmentService } from '../services/appointment.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  totalAppointments = 0;
  totalRevenue = 0;
  totalOpd = 0;
  totalIpd = 0;
  lowStockItems = 0;

  constructor(
    private hmisService: HmisModulesService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit() {
    // Calculate stats
    this.appointmentService.getAppointments().subscribe(apps => {
      this.totalAppointments = apps.length;
    });

    this.hmisService.getBillRecords().subscribe(bills => {
      this.totalRevenue = bills.reduce((sum, b) => b.status === 'Paid' ? sum + b.amount : sum, 0);
    });

    this.hmisService.getOpdRecords().subscribe(opd => this.totalOpd = opd.length);
    this.hmisService.getIpdRecords().subscribe(ipd => this.totalIpd = ipd.length);
    this.hmisService.getInventoryItems().subscribe(inv => {
      this.lowStockItems = inv.filter(i => i.quantity < i.minRequired).length;
    });
  }

  printReport() {
    window.print();
  }
}
