export interface MaterialResponse {
  gradeId: number;
  gradeName: string;
  termId: number;
  term: number;
  courseId: number;
  courseName: string;
  teacherName: string;
  materials: string;
  materialType: string;
}

export interface PaginatedMaterialResponse {
  content: MaterialResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface PaginatedMaterials {
  items: MaterialResponse[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export interface MaterialFilterOption {
  value: string;
  labelKey: string;
}

export const MATERIAL_GRADE_OPTIONS: readonly MaterialFilterOption[] = [
  { value: 'ALL', labelKey: 'materials.allGrades' },
  { value: 'Grade 10', labelKey: 'materials.grade10' },
  { value: 'Grade 11', labelKey: 'materials.grade11' },
  { value: 'Grade 12', labelKey: 'materials.grade12' },
];

export const MATERIAL_TYPE_OPTIONS: readonly MaterialFilterOption[] = [
  { value: 'ALL', labelKey: 'materials.allTypes' },
  { value: 'Core', labelKey: 'materials.type.Core' },
  { value: 'Elective', labelKey: 'materials.type.Elective' },
];
