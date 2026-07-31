import { Component, OnInit } from '@angular/core';
import { HmisModulesService, LabTest } from '../services/hmis-modules.service';

@Component({
  selector: 'app-laboratory',
  templateUrl: './laboratory.component.html',
  styleUrls: ['./laboratory.component.scss']
})
export class LaboratoryComponent implements OnInit {
  tests: LabTest[] = [];

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getLabTests().subscribe(data => this.tests = data);
  }

  completeTest(id: string) {
    const result = prompt('Enter test results / findings:');
    if (result) {
      this.hmisService.updateLabStatus(id, 'Completed', result);
    }
  }
}
