import { TestBed } from '@angular/core/testing';

import { AiSpeechTextService } from './ai-speech-text.service';

describe('AiSpeechTextService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AiSpeechTextService = TestBed.get(AiSpeechTextService);
    expect(service).toBeTruthy();
  });
});
