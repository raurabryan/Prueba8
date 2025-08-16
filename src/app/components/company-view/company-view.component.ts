import { Component } from '@angular/core';

@Component({
  selector: 'app-company-view',
  templateUrl: './company-view.component.html',
})
export class CompanyViewComponent {
  company = {
    name: 'Fashion Trends',
    ruc: '1799999999001',
    address: 'Av. Amazonas N34-56 y Naciones Unidas, Quito',
    branches: 5
  };
}
