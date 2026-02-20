import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss'
})
export class AdminProductsComponent {
  protected productService = inject(ProductService);
  protected toast = inject(ToastService);

  searchTerm = '';
  genderFilter = '';
  showModal = false;

  get products() {
    return this.productService.getAllProducts().filter(p => {
      const matchSearch = p.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchGender = !this.genderFilter || p.gender === this.genderFilter;
      return matchSearch && matchGender;
    });
  }
}
