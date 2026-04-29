import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  error = '';

  constructor(private router: Router) {}

  login() {
    const savedUser = JSON.parse(localStorage.getItem('registeredUser') || 'null');

    if (!savedUser) {
      this.error = 'No account found. Please register first.';
      return;
    }

    if (this.email === savedUser.email && this.password === savedUser.password) {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Invalid email or password.';
    }
  }
}