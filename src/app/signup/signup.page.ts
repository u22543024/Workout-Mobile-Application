import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone:false,
  templateUrl: 'signup.page.html'
})
export class SignupPage {
  username = '';
  password = '';
  emailErrorMessage='';
  passwordErrorMessage='';

  constructor(private router: Router) {}

  signup() {
     
     this.emailErrorMessage = '';
     this.passwordErrorMessage='';
    
    if (!this.username || !this.password ) {
      this.emailErrorMessage = 'Email required.';
      this.passwordErrorMessage = 'Password required.';
      return;
    }
    if (localStorage.getItem(this.username)) {
      alert('Username already exists.');
      return;
    }
    localStorage.setItem(this.username, JSON.stringify({ password: this.password }));
    alert('User registered! Please login.');
    this.router.navigate(['/']);
  }
}
