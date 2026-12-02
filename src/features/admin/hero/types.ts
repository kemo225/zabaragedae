export type HeroImage = {
  id: number;
  imageUrl: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
