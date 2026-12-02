export interface TourCategory {
  id: number;
  slug: string;
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TourCategoryResponseItem {
  id: number;
  name: string;
  slug?: string | null;
  badge?: string | null;
  tag?: string | null;
  title?: string | null;
  description?: string | null;
  imageUrl?: string | null;
}

export interface TourCategoryTripsResponse {
  success: boolean;
  message: string;
  data: Array<{
    description: string;
  }>;
}
