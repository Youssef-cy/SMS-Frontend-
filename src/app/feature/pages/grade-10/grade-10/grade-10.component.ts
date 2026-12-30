import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialsService } from '../../../../core/service/materials';
import { Material } from '../../../../core/model/material.model.model';
import { HeaderComponent } from '../../../../shared/header/header/header.component';
import { SearchBarComponent } from '../../../../shared/search-bar/search-bar/search-bar.component';

@Component({
  selector: 'app-grade-10',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SearchBarComponent],
  templateUrl: './grade-10.component.html',
  styleUrls: ['./grade-10.component.scss']
})
export class Grade10Component implements OnInit {
  materials: Material[] = [];
  filtered: Material[] = [];
  loading = true;
  error: string | null = null;

  constructor(private materialsService: MaterialsService) {}

  ngOnInit(): void {
    this.loadMaterials();
  }

  loadMaterials(): void {
    this.loading = true;
    this.materialsService.getByGrade('Grade 10').subscribe({
      next: (data) => {
        this.materials = data;
        this.filtered = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load materials. Please try again later.';
        this.loading = false;
      }
    });
  }

  onSearch(query: string): void {
    if (!query) {
      this.filtered = this.materials;
      return;
    }
    this.filtered = this.materials.filter(m =>
      m.fileLink.toLowerCase().includes(query) ||
      m.teacher.toLowerCase().includes(query) ||
      m.course.toLowerCase().includes(query) ||
      m.type.toLowerCase().includes(query)
    );
  }
}
