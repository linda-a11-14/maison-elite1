# 🚀 Guide Complet — MAISON ÉLITE Angular E-Commerce
## Mise en place étape par étape

---

## ✅ ÉTAPE 1 — Prérequis

Vérifiez que vous avez installé :

```bash
node --version    # >= 18.0.0
npm --version     # >= 9.0.0
```

Installez Angular CLI globalement :
```bash
npm install -g @angular/cli
```

---

## ✅ ÉTAPE 2 — Créer le projet Angular

```bash
ng new maison-elite --standalone --routing --style=scss
cd maison-elite
```

Répondez **Yes** à la question sur le routing.

---

## ✅ ÉTAPE 3 — Structure des dossiers

Créez la structure suivante dans `src/app/` :

```
src/app/
├── core/
│   ├── models/
│   │   ├── product.model.ts
│   │   └── user.model.ts
│   ├── services/
│   │   ├── product.service.ts
│   │   ├── cart.service.ts
│   │   ├── auth.service.ts
│   │   ├── order.service.ts
│   │   └── toast.service.ts
│   └── guards/
│       └── auth.guard.ts
│
├── shared/
│   └── components/
│       ├── navbar/
│       ├── cart-sidebar/
│       ├── product-card/
│       └── toast/
│
└── features/
    ├── home/
    ├── shop/
    ├── product-detail/
    ├── auth/
    │   ├── login/
    │   └── register/
    ├── client-dashboard/
    │   ├── overview/
    │   ├── orders/
    │   ├── profile/
    │   ├── wishlist/
    │   └── addresses/
    └── admin-dashboard/
        ├── overview/
        ├── products/
        ├── orders/
        ├── clients/
        ├── analytics/
        └── inventory/
```

Commandes pour créer tous les composants :

```bash
# Models & Services (créer les fichiers manuellement ou avec ng generate)
mkdir -p src/app/core/{models,services,guards}
mkdir -p src/app/shared/components/{navbar,cart-sidebar,product-card,toast}
mkdir -p src/app/features/{home,shop,product-detail}
mkdir -p src/app/features/auth/{login,register}
mkdir -p src/app/features/client-dashboard/{overview,orders,profile,wishlist,addresses}
mkdir -p src/app/features/admin-dashboard/{overview,products,orders,clients,analytics,inventory}
```

---

## ✅ ÉTAPE 4 — Configurer les fonts dans index.html

Dans `src/index.html`, ajoutez dans le `<head>` :

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Raleway:wght@300;400;500;600&display=swap" rel="stylesheet">
```

---

## ✅ ÉTAPE 5 — Copier les fichiers du projet

### 5.1 Fichiers de configuration racine
Copiez ces fichiers à la racine du projet :
- `src/styles.scss` (styles globaux avec variables CSS)
- `src/main.ts`
- `src/app/app.config.ts`
- `src/app/app.routes.ts`
- `src/app/app.component.ts`

### 5.2 Models
Copiez dans `src/app/core/models/` :
- `product.model.ts`
- `user.model.ts`

### 5.3 Services
Copiez dans `src/app/core/services/` :
- `product.service.ts`
- `cart.service.ts`
- `auth.service.ts`
- `order.service.ts`
- `toast.service.ts`

### 5.4 Guards
Copiez dans `src/app/core/guards/` :
- `auth.guard.ts`

### 5.5 Shared Components
Copiez dans `src/app/shared/components/` :
- `navbar/` (navbar.component.ts + .html + .scss)
- `cart-sidebar/` (cart-sidebar.component.ts + .html + .scss)
- `product-card/` (product-card.component.ts + .html + .scss)
- `toast/toast.component.ts`

### 5.6 Features
Copiez tous les fichiers dans leurs répertoires respectifs.

---

## ✅ ÉTAPE 6 — Configurer app.routes.ts

Le fichier `app.routes.ts` définit toutes les routes avec **lazy loading** :

```typescript
// Routes principales
/               → HomeComponent
/shop/:gender   → ShopComponent (femme ou homme)
/product/:id    → ProductDetailComponent
/login          → LoginComponent (protégé par guestGuard)
/register       → RegisterComponent (protégé par guestGuard)
/dashboard/**   → ClientDashboardComponent (protégé par authGuard)
/admin/**       → AdminDashboardComponent (protégé par adminGuard)
```

---

## ✅ ÉTAPE 7 — Comprendre les Services (Angular Signals)

Le projet utilise les **Signals Angular 17** pour la réactivité :

### CartService
```typescript
// Signal pour les items du panier
readonly items = signal<CartItem[]>([]);

// Signal calculé automatiquement
readonly totalItems = computed(() =>
  this.items().reduce((sum, item) => sum + item.qty, 0)
);
```

### ProductService
```typescript
// Filtrage réactif avec computed
readonly filteredProducts = computed(() => {
  let items = this.allProducts.filter(p => p.gender === this.genderFilter());
  items = items.filter(p => p.price <= this.priceMax());
  // ... tri, etc.
  return items;
});
```

### AuthService
```typescript
// Gère la session utilisateur
login(email, password) → { success, message }
logout() → navigate to '/'
isAdmin() → boolean
```

---

## ✅ ÉTAPE 8 — Comptes de démonstration

| Rôle   | Email                    | Mot de passe |
|--------|--------------------------|--------------|
| Client | sophie@email.com         | 123456       |
| Admin  | admin@maisonelite.com    | admin123     |

---

## ✅ ÉTAPE 9 — Lancer le projet

```bash
npm install
ng serve
```

Ouvrez votre navigateur sur : **http://localhost:4200**

---

## ✅ ÉTAPE 10 — Build de production

```bash
ng build --configuration production
```

Les fichiers compilés se trouvent dans `dist/maison-elite/`.

---

## 📁 Architecture détaillée

### Flux de données

```
ProductService (Signals)
    ↓ filteredProducts (computed)
ShopComponent (lit le signal)
    ↓ [product]
ProductCardComponent
    ↓ (click) addToCart
CartService
    ↓ items (signal)
CartSidebarComponent (affiche)
```

### Guards de navigation

```
/login → guestGuard → si connecté, redirige vers /dashboard ou /admin
/dashboard → authGuard → si non connecté, redirige vers /login
/admin → adminGuard → si non admin, redirige vers /dashboard
```

---

## 🎨 Système de design

### Variables CSS (src/styles.scss)
```scss
--cream: #F7F3EE        // Fond principal
--charcoal: #1A1A1A     // Texte principal
--gold: #C9A96E         // Couleur accent
--gold-light: #E8D5B0   // Or clair
--rose: #D4A5A5         // Rose doux
--slate: #4A4A4A        // Texte secondaire
--light-gray: #E8E4DF   // Bordures
--success: #7AAD8A      // Succès
--danger: #C97B7B       // Erreur
```

### Typographie
- **Display** : Cormorant Garamond (titres, prix)
- **Body** : Raleway (texte courant, navigation)

---

## 🔧 Commandes ng generate utiles

```bash
# Générer un composant standalone
ng generate component features/home/home --standalone

# Générer un service
ng generate service core/services/product

# Générer un guard
ng generate guard core/guards/auth
```

---

## 📦 Dépendances utilisées

Aucune librairie externe ! Le projet utilise uniquement :
- `@angular/core` (Signals, Computed)
- `@angular/router` (Lazy loading, Guards)
- `@angular/forms` (FormsModule pour les filtres)
- `@angular/common` (CurrencyPipe, TitlecasePipe)

---

## 🚀 Fonctionnalités implémentées

### Boutique
- ✅ Page d'accueil avec hero split Homme/Femme
- ✅ Filtrage par catégorie (Homme/Femme)
- ✅ Filtrage par prix (slider)
- ✅ Filtrage par sous-catégorie (checkboxes)
- ✅ Tri : prix croissant/décroissant, nom, nouveautés
- ✅ Vue grille / liste
- ✅ Fiche produit détaillée avec sélecteur de taille
- ✅ Panier latéral avec gestion des quantités

### Authentification
- ✅ Connexion (avec comptes demo)
- ✅ Inscription
- ✅ Guards de navigation (auth, admin, guest)
- ✅ Session persistante (localStorage)

### Dashboard Client
- ✅ Vue d'ensemble avec KPIs
- ✅ Historique des commandes
- ✅ Liste de favoris
- ✅ Gestion du profil
- ✅ Gestion des adresses

### Dashboard Admin
- ✅ KPIs et graphiques de ventes
- ✅ Gestion des produits (CRUD + recherche/filtre)
- ✅ Suivi des commandes
- ✅ Liste des clients
- ✅ Statistiques par catégorie
- ✅ Gestion des stocks

---

## 🔮 Prochaines étapes suggérées

1. **Backend** : Connecter à une API REST (NestJS, Spring Boot, etc.)
2. **State Management** : NgRx ou Akita pour des états complexes
3. **Tests** : Jasmine/Karma pour les tests unitaires
4. **Images** : Remplacer Unsplash par un vrai CDN
5. **Paiement** : Intégrer Stripe
6. **PWA** : `ng add @angular/pwa` pour une app installable
