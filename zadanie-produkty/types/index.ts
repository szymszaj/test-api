export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  inStock: boolean;
};

export type ProductFilters = {
  q: string;
  category: string;
  onlyInStock: boolean;
};
