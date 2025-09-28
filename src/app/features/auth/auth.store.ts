import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export type Role = 'ADMIN' | 'USER';

export interface User {
  username: string;
  role: Role;
}

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private _user = signal<User | null>(null);
  user = this._user.asReadonly();

  constructor(private router: Router) {}

  login(user: User) {
    this._user.set(user);
    this.router.navigate(['/dashboard']);
  }

  logout() {
    this._user.set(null);
    this.router.navigate(['/login']);
  }

  get isLoggedIn() {
    return !!this._user();
  }

  get userRole(): Role | null {
    return this._user()?.role ?? null;
  }
}
