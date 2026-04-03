export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Biryani' | 'Karahi' | 'BBQ' | 'Desserts' | 'Beverages';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}
