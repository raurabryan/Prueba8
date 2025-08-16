import { Injectable } from "@angular/core";
import { company, categories, products, stock } from "../data/inventory.data";
import { Company } from "../model/Company";
import { Category } from "../model/Category";
import { Product } from "../model/Product";
import { StockItem } from "../model/StockItem";

@Injectable({
  providedIn: "root"
})
export class InventoryService {

  getCompany(): Company {
    return company;
  }

  getCategories(): Category[] {
    return categories;
  }

  getProducts(): Product[] {
    return products;
  }

  getStock(): StockItem[] {
    return stock;
  }

  getTotalStock(): number {
    return stock.reduce((acc, s) => acc + s.stock, 0);
  }

  getStockByProduct(productId: number): StockItem[] {
    return stock.filter(s => s.productId === productId);
  }

  getBranches(): string[] {
    // Devuelve todas las sucursales únicas
    return [...new Set(this.getStock().map(item => item.branch))];
  }

  getProductsByBranch(branch: string): { product: Product, stock: number }[] {
    // Devuelve los productos y su stock para una sucursal específica
    return this.getStock()
      .filter(item => item.branch === branch)
      .map(item => ({
        product: this.getProducts().find(p => p.id === item.productId)!,
        stock: item.stock
      }));
  }
}
