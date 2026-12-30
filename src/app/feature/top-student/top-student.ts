
import { Component, OnInit } from '@angular/core';
import { TopStudentinterface } from '../../core/model/top-studenti';
import { TopStudentService } from '../../core/service/topstudent-s';

@Component({
  selector: 'app-top-students',
  standalone: true,
  templateUrl: './top-student.html',
  styleUrl: './top-student.scss'
})
export class TopStudentsComponent implements OnInit {

  students: TopStudentinterface[] = [];

  selectedGrade = 'All';
  currentPage = 1;
  pageSize = 10;

  selectedStudent: TopStudentinterface | null = null;

  constructor(private service: TopStudentService) {}

  ngOnInit(): void {
    this.service.getTopStudents().subscribe({
      next: (data) => {
        console.log('Received Data:', data);

        this.students = data;

        console.log('Students Count:', this.students.length);
        console.log('Filtered Students:', this.filteredStudents);
        console.log('Displayed Students:', this.displayedStudents);
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });
  }

  get grades(): string[] {
    return [...new Set(this.students.map(s => s.gradeName))];
  }

  get filteredStudents(): TopStudentinterface[] {
    return this.students.filter(student =>
      this.selectedGrade === 'All' ||
      student.gradeName === this.selectedGrade
    );
  }

  get topStudents(): TopStudentinterface[] {
    return this.filteredStudents.slice(0, 3);
  }

  get displayedStudents(): TopStudentinterface[] {
    const start = (this.currentPage - 1) * this.pageSize;

    return this.filteredStudents.slice(
      start,
      start + this.pageSize
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredStudents.length / this.pageSize);
  }

  get startItem(): number {
    return this.filteredStudents.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(
      this.currentPage * this.pageSize,
      this.filteredStudents.length
    );
  }

  changeGrade(grade: string): void {
    this.selectedGrade = grade;
    this.currentPage = 1;
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  viewStudent(student: TopStudentinterface): void {
    this.selectedStudent = student;
  }

  closeDetails(): void {
    this.selectedStudent = null;
  }
}
