import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AiReceptionAssistantComponent } from './ai-reception-assistant.component';

describe('AiReceptionAssistantComponent', () => {
  let component: AiReceptionAssistantComponent;
  let fixture: ComponentFixture<AiReceptionAssistantComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AiReceptionAssistantComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AiReceptionAssistantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
