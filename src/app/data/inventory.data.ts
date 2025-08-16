import { Company } from "../model/Company";
import { Category } from "../model/Category";
import { Product } from "../model/Product";
import { StockItem } from "../model/StockItem";

export const company: Company = {
  name: "Fashion Trends",
  ruc: "1799999999001",
  address: "Av. Amazonas N34-56 y Naciones Unidas, Quito"
};

export const categories: Category[] = [
  { id: 1, name: "Camisetas" },
  { id: 2, name: "Pantalones" },
  { id: 3, name: "Zapatos" },
];

export const products: Product[] = [
  { id: 1, name: "Camiseta blanca", categoryId: 1 },
  { id: 2, name: "Camiseta negra", categoryId: 1 },
  { id: 3, name: "Pantalón jean", categoryId: 2 },
  { id: 4, name: "Zapatos deportivos", categoryId: 3 },
];

export const stock: StockItem[] = [
  { productId: 1, branch: "Sucursal Norte", stock: 10 },
  { productId: 1, branch: "Sucursal Sur", stock: 5 },
  { productId: 2, branch: "Sucursal Centro", stock: 8 },
  { productId: 3, branch: "Sucursal Norte", stock: 12 },
  { productId: 3, branch: "Sucursal Sur", stock: 7 },
  { productId: 4, branch: "Sucursal Este", stock: 15 },
  { productId: 4, branch: "Sucursal Oeste", stock: 6 },
];
