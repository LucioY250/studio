import type { Category, Product, UserProfile } from "./types";

const categories: Category[] = [
  { 
    id: "hot-coffee", 
    name: "Café Caliente", 
    description: "Rich and intense coffee shots, and the drinks we craft with them." 
  },
  { 
    id: "cold-coffee", 
    name: "Café Frío", 
    description: "Smooth, aromatic coffee brewed to perfection and served cold."
  },
  { 
    id: "desserts", 
    name: "Postres", 
    description: "Handcrafted pastries and sweets to complement your coffee."
  },
];

const products: Product[] = [
  {
    id: "classic-espresso",
    name: "Classic Espresso",
    description: "A rich, aromatic shot of pure coffee.",
    longDescription: "Our Classic Espresso is the heart of our coffee menu. A single, perfect shot delivers a complex flavor profile with notes of dark chocolate and toasted almond, finished with a smooth, syrupy body and a beautiful layer of crema.",
    price: 3.00,
    image: "https://placehold.co/400x400.png",
    imageHint: "espresso shot",
    category: "hot-coffee",
    featured: true,
    ingredients: ["100% Arabica Coffee Beans"],
    customization: {
      size: ["Pequeño", "Mediano", "Grande"],
      milk: [],
    },
  },
  {
    id: "aura-cappuccino",
    name: "AURA Cappuccino",
    description: "Perfectly balanced espresso and steamed milk foam.",
    longDescription: "A harmonious blend of a double shot of our Classic Espresso, steamed milk, and a thick, airy layer of milk foam. The AURA Cappuccino is a timeless classic, offering a creamy texture and a rich coffee flavor that shines through.",
    price: 4.50,
    image: "https://placehold.co/400x400.png",
    imageHint: "cappuccino foam",
    category: "hot-coffee",
    customization: {
      size: ["Pequeño", "Mediano", "Grande"],
      milk: ["Whole Milk", "Skim Milk", "Oat Milk", "Almond Milk"],
    },
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    description: "Smooth espresso and steamed milk with a hint of vanilla.",
    longDescription: "A comforting and popular choice, our Vanilla Latte features our signature espresso combined with velvety steamed milk and a sweet touch of house-made vanilla syrup. It's the perfect sweet treat for any time of day.",
    price: 5.00,
    image: "https://placehold.co/400x400.png",
    imageHint: "latte art",
    category: "hot-coffee",
    featured: true,
    customization: {
      size: ["Pequeño", "Mediano", "Grande"],
      milk: ["Whole Milk", "Skim Milk", "Oat Milk", "Almond Milk"],
    },
  },
  {
    id: "pour-over",
    name: "Single Origin Pour-Over",
    description: "A clean, nuanced cup highlighting a single origin bean.",
    longDescription: "Experience the delicate and distinct flavors of our rotating single-origin beans. The pour-over method produces an exceptionally clean and bright cup, allowing the unique tasting notes of the coffee—from fruity and floral to nutty and chocolatey—to take center stage.",
    price: 6.00,
    image: "https://placehold.co/400x400.png",
    imageHint: "pour over coffee",
    category: "hot-coffee",
    customization: {
      size: ["Pequeño", "Mediano", "Grande"],
      milk: [],
    },
  },
  {
    id: "cold-brew",
    name: "Artisanal Cold Brew",
    description: "Steeped for 18 hours for a smooth, bold flavor.",
    longDescription: "Our Artisanal Cold Brew is a labor of love. We steep coarsely ground coffee in cold water for 18 hours, resulting in a coffee concentrate that is incredibly smooth, low in acidity, and packed with a naturally sweet, chocolatey flavor. Served over ice.",
    price: 5.50,
    image: "https://placehold.co/400x400.png",
    imageHint: "iced coffee glass",
    category: "cold-coffee",
    featured: true,
    customization: {
      size: ["Pequeño", "Mediano", "Grande"],
      milk: ["Whole Milk", "Skim Milk", "Oat Milk", "Almond Milk", "None"],
    },
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    description: "Flaky croissant with a sweet almond filling.",
    longDescription: "A buttery, flaky croissant filled with a generous amount of sweet, rich almond paste (frangipane) and topped with toasted almond slices and a dusting of powdered sugar. A truly decadent and satisfying pastry.",
    price: 4.75,
    image: "https://placehold.co/400x400.png",
    imageHint: "almond croissant",
    category: "desserts",
    customization: {
      size: [],
      milk: [],
    }
  },
  {
    id: "chocolate-chip-cookie",
    name: "Chocolate Chip Cookie",
    description: "Classic and chewy, with large chocolate chunks.",
    longDescription: "The ultimate comfort food. Our chocolate chip cookie is perfectly baked to be soft and chewy on the inside with slightly crispy edges, and it's loaded with high-quality dark chocolate chunks. A simple, yet perfect, treat.",
    price: 3.50,
    image: "https://placehold.co/400x400.png",
    imageHint: "chocolate cookie",
    category: "desserts",
    customization: {
      size: [],
      milk: [],
    }
  },
];

const userProfile: UserProfile = {
  name: "Alex Doe",
  email: "alex.doe@example.com",
  avatar: "https://placehold.co/128x128.png",
  avatarHint: "person smiling",
  preferences: "I love creamy and slightly sweet coffees. Not a fan of anything too bitter or acidic. I usually drink oat milk lattes.",
  loyaltyPoints: 7,
  orderHistory: [
    { id: "ORD001", date: "2024-05-20", items: [{ productName: "Vanilla Latte", quantity: 1 }, { productName: "Almond Croissant", quantity: 1 }], total: 9.75 },
    { id: "ORD002", date: "2024-05-18", items: [{ productName: "AURA Cappuccino", quantity: 2 }], total: 9.00 },
    { id: "ORD003", date: "2024-05-15", items: [{ productName: "Artisanal Cold Brew", quantity: 1 }], total: 5.50 },
    { id: "ORD004", date: "2024-05-12", items: [{ productName: "Vanilla Latte", quantity: 1 }], total: 5.00 },
  ],
};

// Simulate API calls
export const getCategories = async (): Promise<Category[]> => {
  return new Promise(resolve => setTimeout(() => resolve(categories), 200));
};

export const getProducts = async (category?: string): Promise<Product[]> => {
  return new Promise(resolve => {
    if (category) {
      resolve(products.filter(p => p.category === category));
    } else {
      resolve(products);
    }
  });
};

export const getProductsByCategory = async (): Promise<{ category: Category; products: Product[] }[]> => {
  return new Promise(resolve => {
    const grouped = categories.map(cat => ({
      category: cat,
      products: products.filter(p => p.category === cat.id)
    }));
    resolve(grouped);
  });
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  return new Promise(resolve => resolve(products.filter(p => p.featured).slice(0,3)));
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return new Promise(resolve => resolve(products.find(p => p.id === id)));
};

export const getUserProfile = async (): Promise<UserProfile> => {
  return new Promise(resolve => resolve(userProfile));
};
