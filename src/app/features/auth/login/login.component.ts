import { NgClass, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore, Role } from '../auth.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, NgIf],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  showPassword = signal<boolean>(false);
  showLoginErrorMsg = signal<string>('');

  private readonly router = inject(Router);
  private readonly authStore = inject(AuthStore);

  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // initialize form
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      // password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  onLogin() {
    // this.authStore.login({ username: 'username', role: 'role' as Role });
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      // ✅ Replace this with your real auth service call
      if (
        (username === 'admin' && password === 'admin') ||
        (username === 'user' && password === 'user123')
      ) {
        const role: string = username === 'admin' ? 'ADMIN' : 'USER';
        this.authStore.login({ username, role: role as Role });
        this.showLoginErrorMsg.set('');
      } else {
        console.log('Invalid credentials ❌');
        this.showLoginErrorMsg.set('Invalid username or password');
      }
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  getFieldError(control: AbstractControl | null | undefined, errorKey: string): boolean {
    return !!(control?.invalid && (control.touched || control.dirty) && control.errors?.[errorKey]);
  }
}
