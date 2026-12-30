import { Component, signal } from '@angular/core';
import { StudentInterface } from '../../../core/model/student-interface';
import { StudentService } from '../../../core/service/student-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrl: './student.scss'
})
export class Student {
  students = signal<StudentInterface[]>([]);
  searchText = signal('');
  selectedGrade = signal('ALL');

  constructor(
    private studentService: StudentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (response: StudentInterface[]) => {
        this.students.set(response);
        console.log('Students:', response);
        console.log('Students count:', this.students().length);
      },
      error: (error: any) => {
        console.error('Error loading students:', error);
      }
    });
  }

  get filteredStudents(): StudentInterface[] {
    const search = this.searchText().toLowerCase();
    const grade = this.selectedGrade();

    return this.students().filter(student =>
      (grade === 'ALL' || student.gradeName === grade) &&
      (
        student.firstName.toLowerCase().includes(search) ||
        student.studentId.toString().includes(search)
      )
    );
  }

  get grades(): string[] {
    return [...new Set(this.students().map(s => s.gradeName))];
  }

  updateSearch(value: string): void {
    this.searchText.set(value);
    this.currentPage.set(1);
  }

  updateGrade(value: string): void {
    this.selectedGrade.set(value);
    this.currentPage.set(1);
  }
  openProfile(id: number): void {
    this.router.navigate(['/studentProfile', id]);
  }


  currentPage = signal(1);
  pageSize = 8;

  get totalPages(): number {
    return Math.ceil(this.filteredStudents.length / this.pageSize);
  }

  get paginatedStudents(): StudentInterface[] {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.filteredStudents.slice(
      start,
      start + this.pageSize
    );
  }

  get pages(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage.set(page);
    }
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  get startItem(): number {
    if (this.filteredStudents.length === 0) return 0;

    return (this.currentPage() - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(
      this.currentPage() * this.pageSize,
      this.filteredStudents.length
    );
  }
}
