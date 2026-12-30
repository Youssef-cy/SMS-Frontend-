import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MaterialsService } from '../../core/service/materials/materials.service';
import { MaterialsComponent } from './materials';

describe('MaterialsComponent', () => {
  let component: MaterialsComponent;
  let fixture: ComponentFixture<MaterialsComponent>;

  beforeEach(async () => {
    const materialsServiceMock = {
      getMaterials: () =>
        of({
          items: [],
          page: 0,
          size: 100,
          totalItems: 0,
          totalPages: 1,
        }),
      filterMaterials: () => [],
    };

    await TestBed.configureTestingModule({
      imports: [MaterialsComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MaterialsService, useValue: materialsServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MaterialsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
