import rawReviews from '../../content/reviews.json';

export type Review = {
  id: string;
  author: string;
  role?: string;
  serviceCode?: string;
  rating: number;
  comment: string;
  date: string;
  verified?: boolean;
};

export const reviews: Review[] = Array.isArray(rawReviews) ? (rawReviews as Review[]) : [];

export function hasGenuineReviews(): boolean {
  return reviews.length > 0;
}
