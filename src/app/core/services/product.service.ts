import { Injectable, signal, computed } from '@angular/core';
import { Product, SortOption, GenderCategory } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private readonly allProducts: Product[] = [
    // ===== FEMME =====
    {
      id: 1, name: 'Robe Soirée Noir', brand: 'MAISON ÉLITE',
      price: 620, badge: 'new', category: 'robes', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80',
      desc: 'Une robe de soirée intemporelle en crêpe de soie noire. Coupe fourreau avec décolleté en V subtil et fente arrière. Parfaite pour les occasions les plus élégantes.',
      sizes: ['34','36','38','40','42'], stock: 18
    },
    {
      id: 2, name: 'Manteau Cachemire Beige', brand: 'MAISON ÉLITE',
      price: 890, oldPrice: 1200, badge: 'sale', category: 'manteaux', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80',
      desc: 'Manteau en pur cachemire double face. Doublure en soie, boutonnière dorée. Un investissement mode pour la vie.',
      sizes: ['XS','S','M','L','XL'], stock: 7
    },
    {
      id: 3, name: 'Blouse Satin Ivoire', brand: 'MAISON ÉLITE',
      price: 195, badge: '', category: 'tops', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80',
      desc: 'Blouse en satin de soie ivoire avec col romantique à volants. Coupe fluide et légère.',
      sizes: ['XS','S','M','L'], stock: 24
    },
    {
      id: 4, name: 'Pantalon Wide Leg Noir', brand: 'MAISON ÉLITE',
      price: 310, badge: '', category: 'pantalons', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      desc: 'Pantalon taille haute à jambes larges en laine vierge. Une silhouette graphique et élégante.',
      sizes: ['36','38','40','42','44'], stock: 15
    },
    {
      id: 5, name: 'Robe Midi Floral', brand: 'MAISON ÉLITE',
      price: 280, oldPrice: 380, badge: 'sale', category: 'robes', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
      desc: 'Robe midi en soie imprimée florale. Boutons nacrés sur le devant, ceinture à nouer.',
      sizes: ['34','36','38','40','42'], stock: 12
    },
    {
      id: 6, name: 'Veste Structurée Crème', brand: 'MAISON ÉLITE',
      price: 450, badge: 'new', category: 'manteaux', gender: 'femme',
      img: 'https://images.unsplash.com/photo-1548778052-311f4bc2b502?w=600&q=80',
      desc: 'Veste tailleur en laine crème. Épaules structurées, coupe ajustée, finitions cousues main.',
      sizes: ['XS','S','M','L','XL'], stock: 9
    },

    // ===== HOMME =====
    {
      id: 7, name: 'Costume Marine Slim', brand: 'MAISON ÉLITE',
      price: 980, badge: 'new', category: 'costumes', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
      desc: 'Costume deux pièces en laine Super 130. Coupe slim italienne, doublure soie. La quintessence de l\'élégance masculine.',
      sizes: ['46','48','50','52','54'], stock: 11
    },
    {
      id: 8, name: 'Chemise Lin Blanc', brand: 'MAISON ÉLITE',
      price: 180, oldPrice: 240, badge: 'sale', category: 'chemises', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80',
      desc: 'Chemise en lin portugais. Col classique, boutons en nacre. La pièce essentielle de l\'été.',
      sizes: ['S','M','L','XL','XXL'], stock: 0
    },
    {
      id: 9, name: 'Manteau Oversize Gris', brand: 'MAISON ÉLITE',
      price: 720, badge: '', category: 'manteaux', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&q=80',
      desc: 'Manteau oversize en laine mélangée gris anthracite. Coupe longue, col châle, poches plaquées.',
      sizes: ['S','M','L','XL'], stock: 6
    },
    {
      id: 10, name: 'Pull Cachemire Navy', brand: 'MAISON ÉLITE',
      price: 350, badge: 'new', category: 'pulls', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1614495761463-97c6d8fb1e1f?w=600&q=80',
      desc: 'Pull col rond en cachemire Grade A. Deux fils, 28 mailles. Le luxe à l\'état pur.',
      sizes: ['S','M','L','XL','XXL'], stock: 20
    },
    {
      id: 11, name: 'Pantalon Velours Bordeaux', brand: 'MAISON ÉLITE',
      price: 290, oldPrice: 390, badge: 'sale', category: 'pantalons', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
      desc: 'Pantalon en velours côtelé bordeaux. Coupe droite, taille mi-haute. Une touche de caractère.',
      sizes: ['S','M','L','XL'], stock: 14
    },
    {
      id: 12, name: 'Blazer Tweed Écossais', brand: 'MAISON ÉLITE',
      price: 540, badge: '', category: 'vestes', gender: 'homme',
      img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80',
      desc: 'Blazer en tweed écossais aux motifs Prince de Galles. Col tailleur, passepoilé soie.',
      sizes: ['46','48','50','52','54'], stock: 8
    },
  ];

  // Signals for reactive filtering
  readonly genderFilter = signal<GenderCategory>('femme');
  readonly priceMax = signal<number>(1000);
  readonly sortBy = signal<SortOption>('');
  readonly categoryFilter = signal<string[]>([]);

  readonly filteredProducts = computed(() => {
    let items = this.allProducts.filter(p => p.gender === this.genderFilter());

    // Price filter
    items = items.filter(p => p.price <= this.priceMax());

    // Category filter
    const cats = this.categoryFilter();
    if (cats.length > 0) {
      items = items.filter(p => cats.includes(p.category));
    }

    // Sort
    const sort = this.sortBy();
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc') items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'newest') items = [...items].sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));

    return items;
  });

  getProductById(id: number): Product | undefined {
    return this.allProducts.find(p => p.id === id);
  }

  getAllProducts(): Product[] {
    return this.allProducts;
  }

  getTopProducts() {
    return this.allProducts.slice(0, 5).map(p => ({
      ...p,
      revenue: Math.floor(Math.random() * 15000 + 3000)
    }));
  }

  setGender(gender: GenderCategory) { this.genderFilter.set(gender); }
  setPriceMax(max: number) { this.priceMax.set(max); }
  setSortBy(sort: SortOption) { this.sortBy.set(sort); }
  setCategoryFilter(cats: string[]) { this.categoryFilter.set(cats); }
}
