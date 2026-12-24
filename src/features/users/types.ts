export type InstructorOption = {
  id: string;
  name: string;
  avatar: string | null;
};

export type UsersPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type UsersData = {
  users: InstructorOption[];
  pagination: UsersPagination;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
