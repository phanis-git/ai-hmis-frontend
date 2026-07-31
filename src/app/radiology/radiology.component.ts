import { Component, OnInit } from '@angular/core';
import { HmisModulesService, RadiologyTest } from '../services/hmis-modules.service';

@Component({
  selector: 'app-radiology',
  templateUrl: './radiology.component.html',
  styleUrls: ['./radiology.component.scss']
})
export class RadiologyComponent implements OnInit {
  tests: RadiologyTest[] = [];

  constructor(private hmisService: HmisModulesService) {}

  ngOnInit() {
    this.hmisService.getRadiologyTests().subscribe(data => this.tests = data);
  }

  completeTest(id: string) {
    const result = prompt('Enter radiology scan findings:');
    if (result) {
      this.hmisService.updateRadiologyStatus(id, 'Completed', result);
    }
  }
}
