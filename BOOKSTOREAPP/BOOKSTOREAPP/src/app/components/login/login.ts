import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  constructor(private userService: UserService) {}

  login(email: string, password: string) {

    let data = {
      email,
      password
    };

    console.log('Login Request:', data);

    this.userService.login(data).subscribe({
      next: (res) => {
        console.log('Response:', res);
        alert('Login Success');
      },
      error: (err) => {
        console.error(err);
        alert('Login Failed');
      }
    });
  }
}