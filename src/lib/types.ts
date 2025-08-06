export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  imageHint: string;
  category: string;
  featured?: boolean;
  ingredients?: string[];
  customization?: {
    size: string[];
    milk: string[];
  };
};

export type Category = {
  id: string;
  name: string;
  description: string;
};

export type Order = {
  id: string;
  date: string;
  items: { productName: string; quantity: number }[];
  total: number;
};

export type UserProfile = {
  name: string;
  email: string;
  avatar: string;
  avatarHint: string;
  preferences: string;
  orderHistory: Order[];
  loyaltyPoints: number;
};
