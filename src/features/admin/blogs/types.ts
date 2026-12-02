export type BlogImage = {
  id: number;
  imageUrl: string;
  displayOrder: number;
};

export type BlogSection = {
  id: number;
  sectionNumber: number;
  title: string;
  content: string;
  imageUrl: string | null;
  images?: BlogImage[];
  blogId: number;
};

export type Blog = {
  id: number;
  title: string;
  content: string;
  imageUrl: string | null;
  images?: BlogImage[];
  blogSections: BlogSection[];
};

export type BlogSectionFormValues = {
  id?: number;
  sectionNumber: number;
  title: string;
  content: string;
  imageFile?: File | null;
  imageFiles?: File[];
  imagePreviewUrl?: string;
  imagePreviewUrls?: string[];
};

export type BlogFormValues = {
  id?: number;
  title: string;
  content: string;
  imageFile?: File | null;
  imageFiles?: File[];
  blogSections: BlogSectionFormValues[];
};

export type BlogListParams = {
  pageNumber: number;
  pageSize: number;
};

export type ApiResponse<TData> = {
  success: boolean;
  message: string;
  data: TData;
};
