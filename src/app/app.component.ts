import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CompanyViewComponent } from "./components/company-view/company-view.component";
import { InventoryItemComponent } from "./components/inventory-item/inventory-item.component";
import { InventoryViewComponent } from "./components/inventory-view/inventory-view.component";
import { InventoryService } from "./services/inventory.service";
import { Product } from "./model/Product";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, CompanyViewComponent, InventoryItemComponent, InventoryViewComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Prueba';

  branches: string[] = [];
  productsByBranch: { [branch: string]: { product: Product, stock: number }[] } = {};

  constructor(private inventoryService: InventoryService) {
    this.branches = this.inventoryService.getBranches();
    this.branches.forEach(branch => {
      this.productsByBranch[branch] = this.inventoryService.getProductsByBranch(branch);
    });
  }
}
