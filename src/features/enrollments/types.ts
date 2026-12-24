export type EnrollmentStatus = "PENDING" | "ENROLLED";

export type EnrollmentCourse = {
  id: string;
  title: string;
  thumbnail: string | null;
  price: number;
};

export type EnrollmentStudent = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
};

export type MyEnrollment = {
  id: string;
  studentId: string;
  courseId: string;
  status: EnrollmentStatus;
  createdAt: string;
  updatedAt: string;
  course: EnrollmentCourse;
};

export type Enrollment = {
  id: string;
  studentId: string;
  courseId: string;
  status: EnrollmentStatus;
  createdAt: string;
  updatedAt: string;
  student: EnrollmentStudent;
  course: EnrollmentCourse & {
    instructorId: string;
  };
};

export type EnrollmentsPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type EnrollmentsListData = {
  enrollments: Enrollment[];
  pagination: EnrollmentsPagination;
};

export type GetEnrollmentsParams = {
  page?: number;
  limit?: number;
};

export type CreateEnrollmentInput = {
  courseId: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
