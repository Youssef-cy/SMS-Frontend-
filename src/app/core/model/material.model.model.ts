export interface Material {
  id: number;
  fileLink: string;
  teacher: string;
  course: string;
  type: 'Core' | 'Elective';
  grade: string;
}
