import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthStore } from '../../features/auth/auth.store';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="bg-[#FFFFFF] shadow-md">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between flex-wrap">
        <!-- Left Logo -->
        <div class="flex items-center flex-shrink-0 mr-4">
          <img src="images/MH-logo-preview.png" alt="Left Logo" class="h-16 w-auto" />
        </div>

        <!-- Center Title -->
        <div class="flex-1 text-center">
          <h1 class="text-lg md:text-xl lg:text-2xl font-bold text-gray-800">
            PUNE IRRIGATION PROJECT CIRCLE
          </h1>
        </div>

        <!-- Right Section -->
        <div class="flex items-center space-x-4 mt-2 md:mt-0">
          <!-- Right Logo -->
          @if (!authStore.isLoggedIn) {
            <img
              src="images/pipc-logo-preview.png"
              alt="Right Logo"
              class="h-16 w-auto bg-transparent"
            />
          }
          <!-- Welcome Message -->
          <ng-container *ngIf="authStore.user() as user">
            <div class="text-right hidden sm:block">
              <p class="text-gray-700 text-sm md:text-base">
                Welcome, <span class="font-semibold">{{ user.username }}</span>
              </p>
            </div>

            <!-- Logout Button -->
            <button
              (click)="authStore.logout()"
              class="flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
            >
              Logout
            </button>
          </ng-container>
        </div>
      </div>
    </header>
  `,
  styles: [],
})
export class HeaderComponent {
  constructor(public authStore: AuthStore) {
    console.log('AuthStore User:', this.authStore.user());
  }
}
