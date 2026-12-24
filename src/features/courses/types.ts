export type CourseInstructor = {
  id: string;
  name: string;
  avatar: string | null;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  thumbnail: string | null;
  price: number;
  instructorId: string;
  createdAt: string;
  updatedAt: string;
  instructor: CourseInstructor;
};

export type CoursePagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type CoursesData = {
  courses: Course[];
  pagination: CoursePagination;
};

export type GetCoursesParams = {
  search?: string;
  instructorId?: string;
  page?: number;
  limit?: number;
};

export type CreateCourseInput = {
  title: string;
  description: string;
  thumbnail?: string | null;
  price: number;
  instructorId?: string;
};

export type UpdateCourseInput = {
  title?: string;
  description?: string;
  thumbnail?: string | null;
  price?: number;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
