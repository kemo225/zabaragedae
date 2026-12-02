export type Setting = {
  id: number;
  key: string;
  value: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

