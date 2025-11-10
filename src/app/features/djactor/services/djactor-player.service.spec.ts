import { TestBed } from '@angular/core/testing';

import { DjactorPlayerService } from './djactor-player.service';

describe('DjactorPlayerService', () => {
  let service: DjactorPlayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DjactorPlayerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
