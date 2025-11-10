import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DjPlayerComponent } from './dj-player.component';

describe('DjPlayerComponent', () => {
  let component: DjPlayerComponent;
  let fixture: ComponentFixture<DjPlayerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DjPlayerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DjPlayerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
