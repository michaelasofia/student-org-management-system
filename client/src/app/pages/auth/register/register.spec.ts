import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  name = '';
  email = '';
  password = '';
  course = '';
  error = '';

  constructor(private router: Router) {}

  register() {
    if (!this.name || !this.email || !this.password || !this.course) {
      this.error = 'Please fill in all fields.';
      return;
    }

    localStorage.setItem(
      'registeredUser',
      JSON.stringify({
        name: this.name,
        email: this.email,
        password: this.password,
        course: this.course
      })
    );

    alert('Account created successfully. Please login.');
    this.router.navigate(['/login']);
  }
}