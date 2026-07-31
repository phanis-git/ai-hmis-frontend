import { TestBed } from '@angular/core/testing';

import { AiInterpreterService } from './ai-interpreter.service';

describe('AiInterpreterService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AiInterpreterService = TestBed.get(AiInterpreterService);
    expect(service).toBeTruthy();
  });
});
