import { Component, OnInit } from '@angular/core';
import { HmisModulesService, OpdRecord } from '../services/hmis-modules.service';

@Component({
  selector: 'app-opd',
  templateUrl: './opd.component.html',
  styleUrls: ['./opd.component.scss']
})
export class OpdComponent implements OnInit {
  records: OpdRecord[] = [];
  newRecord = { patientName: '', ageGender: '', doctorName: '', symptoms: '', vitals: '', status: 'Waiting' as const };

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getOpdRecords().subscribe(data => this.records = data);
  }

  addRecord() {
    if (!this.newRecord.patientName || !this.newRecord.doctorName) return;
    this.hmisService.addOpdRecord(this.newRecord);
    this.newRecord = { patientName: '', ageGender: '', doctorName: '', symptoms: '', vitals: '', status: 'Waiting' };
  }
}
