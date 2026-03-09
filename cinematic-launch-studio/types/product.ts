export type Product = {
  id: string;
  product_name: string;
  description: string;
  price: string;
  stock: number;
  images: string[];
  model3dUrl: string | null;
  category: string;
  featured: boolean;
  visible: boolean;
  created_at: string;
};
