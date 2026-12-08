export interface ProductPreview {
  _id: string;
  name: string;
  price: number;
  category?: string;
  image?: string;
  rating?: number;
}

export interface Product extends ProductPreview {
  description: string;
  brand: string;
  reviewsCount: number;
  tags: string[];
}
