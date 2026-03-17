import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: 'login.page.html'
})
export class LoginPage {
  username = '';
  password = '';
  errorMessage='';

  constructor(private router: Router) {}
  
  ionViewWillEnter() {
    this.username = '';
    this.password = '';
  }

  login() {
    
    this.errorMessage='';

    const storedUser = JSON.parse(localStorage.getItem(this.username) || '{}');
    if (storedUser.password === this.password) {
      localStorage.setItem('currentUser', this.username);
      this.router.navigate(['/workout-programs']);
    } else {
      this.errorMessage = 'Invalid email or password. Please try again.';
    }
  }
}
