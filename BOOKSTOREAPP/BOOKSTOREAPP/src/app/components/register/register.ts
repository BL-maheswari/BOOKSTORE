import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  username = '';
  email = '';
  password = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register(username: string, email: string, password: string) {

    let data = {
      username,
      email,
      password
    };

    console.log(data);

    this.userService.register(data).subscribe({
      next: (res) => {
        console.log(res);
        alert('Registration Success');

        // 🔥 NAVIGATE TO LOGIN PAGE
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        alert('Registration Failed');
      }
    });
  }
}