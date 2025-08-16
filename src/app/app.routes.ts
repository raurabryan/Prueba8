import { Routes } from "@angular/router";
import { CompanyViewComponent } from "./components/company-view/company-view.component";
import { InventoryViewComponent } from "./components/inventory-view/inventory-view.component";

export const routes: Routes = [
  { path: "", component: CompanyViewComponent },
  { path: "inventario", component: InventoryViewComponent }
];
