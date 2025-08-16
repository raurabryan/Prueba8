import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockItem } from '../../model/StockItem';

@Component({
  selector: 'app-inventory-item',
  templateUrl: './inventory-item.component.html',
  imports: [CommonModule]
})
export class InventoryItemComponent {
  @Input() stockItems: StockItem[] = [];

  get stockTotal(): number {
    return this.stockItems.reduce((sum, item) => sum + item.stock, 0);
  }
}
