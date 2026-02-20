import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'shop',
    loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent)
  },
  {
    path: 'shop/:gender',
    loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./features/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/client-dashboard/client-dashboard.component').then(m => m.ClientDashboardComponent),
        children: [
          { path: '', redirectTo: 'overview', pathMatch: 'full' },
          { path: 'overview', loadComponent: () => import('./features/client-dashboard/overview/overview.component').then(m => m.OverviewComponent) },
          { path: 'orders', loadComponent: () => import('./features/client-dashboard/orders/client-orders.component').then(m => m.ClientOrdersComponent) },
          { path: 'profile', loadComponent: () => import('./features/client-dashboard/profile/profile.component').then(m => m.ProfileComponent) },
          { path: 'wishlist', loadComponent: () => import('./features/client-dashboard/wishlist/wishlist.component').then(m => m.WishlistComponent) },
          { path: 'addresses', loadComponent: () => import('./features/client-dashboard/addresses/addresses.component').then(m => m.AddressesComponent) },
        ]
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
        children: [
          { path: '', redirectTo: 'overview', pathMatch: 'full' },
          { path: 'overview', loadComponent: () => import('./features/admin-dashboard/overview/admin-overview.component').then(m => m.AdminOverviewComponent) },
          { path: 'products', loadComponent: () => import('./features/admin-dashboard/products/admin-products.component').then(m => m.AdminProductsComponent) },
          { path: 'orders', loadComponent: () => import('./features/admin-dashboard/orders/admin-orders.component').then(m => m.AdminOrdersComponent) },
          { path: 'clients', loadComponent: () => import('./features/admin-dashboard/clients/admin-clients.component').then(m => m.AdminClientsComponent) },
          { path: 'analytics', loadComponent: () => import('./features/admin-dashboard/analytics/admin-analytics.component').then(m => m.AdminAnalyticsComponent) },
          { path: 'inventory', loadComponent: () => import('./features/admin-dashboard/inventory/admin-inventory.component').then(m => m.AdminInventoryComponent) },
        ]
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
