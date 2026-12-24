export type NavTab = 'explore' | 'flavors' | 'saved' | 'more';

export type CityFilter = 'all' | '台北' | '台中' | '台南';

export type FlavorCategory = '咖啡酒香' | '茶韻抹茶' | '芋泥果香' | '香草焦糖';

export type DessertCategory =
  | 'all'
  | '千層與提拉米蘇'
  | '茶香與抹茶'
  | '法式烘焙與布丁';

export interface Shop {
  id: string;
  name: string;
  city: '台北' | '台中' | '台南';
  district: string;
  category: Exclude<DessertCategory, 'all'>;
  flavor: FlavorCategory;
  signature: string;
  description: string;
  address: string;
  transit: string;
  openingHours: string;
  hoursShort: string;
  rules: string;
  rating: string;
  reviewCount: number;
  distance: string;
  status: string;
  image: string;
  pinLeft: string;
  pinTop: string;
  highlightTags: string[];
  ratingBreakdown: { star: number; percent: number }[];
  featured?: boolean;
  phone: string;
}

export interface DessertItem {
  id: string;
  shopId: string;
  name: string;
  shop: string;
  district: string;
  flavor: FlavorCategory;
  menuFlavorLabel?: string;
  price: number;
  rating: string;
  desc: string;
  image: string;
}

export interface FlavorGroupMeta {
  flavor: FlavorCategory;
  subtitle: string;
  badgeTone: 'tertiary' | 'secondary' | 'surface';
}

export interface Review {
  id: string;
  shopId: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  item: string;
  comment: string;
  photo: string | null;
  helpful: number;
  liked: boolean;
}

export interface Reservation {
  id: string;
  shopId: string;
  shopName: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  note: string;
  createdAt: string;
}

export interface PersistedState {
  savedShopIds: string[];
  savedDessertIds: string[];
  reviews: Review[];
  reservations: Reservation[];
  theme: 'light' | 'dark';
}
