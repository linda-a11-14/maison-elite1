import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentUser = signal<User | null>(null);
  readonly isLoggedIn = signal<boolean>(false);

  // Mock users
  private readonly mockUsers: (User & { password: string })[] = [
    {
      id: 1, firstName: 'Sophie', lastName: 'Martin',
      email: 'sophie@email.com', password: '123456',
      phone: '+33 6 12 34 56 78', role: 'client',
      createdAt: '2023-04-15', totalOrders: 12,
      totalSpent: 2840, loyaltyPoints: 840
    },
    {
      id: 2, firstName: 'Admin', lastName: 'Maison',
      email: 'admin@maisonelite.com', password: 'admin123',
      phone: '+33 1 23 45 67 89', role: 'admin',
      createdAt: '2022-01-01', totalOrders: 0,
      totalSpent: 0, loyaltyPoints: 0
    }
  ];

  constructor(private router: Router) {
    // Restore session from localStorage
    const saved = localStorage.getItem('me_user');
    if (saved) {
      this.currentUser.set(JSON.parse(saved));
      this.isLoggedIn.set(true);
    }
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const user = this.mockUsers.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Email ou mot de passe incorrect.' };
    }
    const { password: _, ...userWithoutPassword } = user;
    this.currentUser.set(userWithoutPassword);
    this.isLoggedIn.set(true);
    localStorage.setItem('me_user', JSON.stringify(userWithoutPassword));
    return { success: true, message: `Bienvenue, ${user.firstName} !` };
  }

  register(firstName: string, lastName: string, email: string, password: string): { success: boolean; message: string } {
    const newUser: User = {
      id: Date.now(), firstName, lastName, email,
      role: 'client', createdAt: new Date().toISOString(),
      totalOrders: 0, totalSpent: 0, loyaltyPoints: 0
    };
    this.currentUser.set(newUser);
    this.isLoggedIn.set(true);
    localStorage.setItem('me_user', JSON.stringify(newUser));
    return { success: true, message: `Compte créé ! Bienvenue, ${firstName} !` };
  }

  logout(): void {
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    localStorage.removeItem('me_user');
    this.router.navigate(['/']);
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }
}
