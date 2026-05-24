import { TestBed } from '@angular/core/testing';

import { Codigoqr } from './codigoqr';

describe('Codigoqr', () => {
  let service: Codigoqr;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Codigoqr);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
