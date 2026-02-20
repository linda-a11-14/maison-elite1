import { Component, OnInit, inject, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { GenderCategory, SortOption } from '../../core/models/product.model';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [FormsModule, ProductCardComponent, TitleCasePipe],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent implements OnInit {
  @Input() gender?: string;

  protected productService = inject(ProductService);

  viewMode: 'grid' | 'list' = 'grid';
  priceValue = 1000;

  readonly sortOptions = [
    { value: '', label: 'Pertinence' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'name-asc', label: 'Nom A–Z' },
    { value: 'newest', label: 'Nouveautés' },
  ];

  readonly categoriesFemme = ['robes', 'manteaux', 'pantalons', 'tops', 'accessoires'];
  readonly categoriesHomme = ['costumes', 'manteaux', 'chemises', 'pulls', 'pantalons', 'vestes'];
  selectedCategories: string[] = [];

  ngOnInit(): void {
    const g = (this.gender === 'homme' ? 'homme' : 'femme') as GenderCategory;
    this.productService.setGender(g);
    this.productService.setPriceMax(1000);
    this.productService.setSortBy('');
    this.productService.setCategoryFilter([]);
    this.selectedCategories = [];
  }

  setGender(g: GenderCategory): void {
    this.productService.setGender(g);
    this.selectedCategories = [];
    this.productService.setCategoryFilter([]);
  }

  get currentGender(): GenderCategory { return this.productService.genderFilter(); }
  get categories() {
    return this.currentGender === 'femme' ? this.categoriesFemme : this.categoriesHomme;
  }

  onPriceChange(value: string): void {
    this.productService.setPriceMax(+value);
  }

  onSortChange(value: string): void {
    this.productService.setSortBy(value as SortOption);
  }

  onCategoryChange(cat: string, checked: boolean): void {
    if (checked) {
      this.selectedCategories = [...this.selectedCategories, cat];
    } else {
      this.selectedCategories = this.selectedCategories.filter(c => c !== cat);
    }
    this.productService.setCategoryFilter(this.selectedCategories);
  }

  isCategoryChecked(cat: string): boolean {
    return this.selectedCategories.includes(cat);
  }
}
