import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { InventoryItemComponent } from "../inventory-item/inventory-item.component";
import { Product } from "../../model/Product";
import { Category } from "../../model/Category";
import { InventoryService } from "../../services/inventory.service";

@Component({
  selector: "app-inventory-view",
  standalone: true,
  templateUrl: "./inventory-view.component.html",
  imports: [CommonModule, InventoryItemComponent]
})
export class InventoryViewComponent {
  products: Product[] = [];
  categories: Category[] = [];
  totalStock: number = 0;

  constructor(private inventoryService: InventoryService) {
    this.products = this.inventoryService.getProducts();
    this.categories = this.inventoryService.getCategories();
    this.totalStock = this.inventoryService.getTotalStock();
  }

  getCategoryName(id: number): string {
    return this.categories.find(c => c.id === id)?.name ?? "Sin categoría";
  }

  getStockByProduct(productId: number) {
    return this.inventoryService.getStockByProduct(productId);
  }
}
