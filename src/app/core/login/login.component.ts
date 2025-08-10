import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm, NgModel  } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LoginService } from '../../services/login/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginObj: any = {
    email: '',
    password: '',
  }

  constructor(private toastr: ToastrService, private router: Router,
    private loginService: LoginService,
  ) { }

  onSubmit(login: NgForm): void {

    if (login.valid) {
      const credentials  = login.value;
      this.loginService.login(credentials).subscribe({
        next: (res:any) => {
          if(this.loginService.isLoggedIn()){
            this.router.navigate(['/admin/dashboard']);
            this.toastr.success('You Have Successfully login', 'Success');
          }else{
            this.toastr.error('Invalid Email or Password', 'Error');
          }
        },
        error: (err) => {
          this.toastr.error('Login failed, please try again.', err);
        }
      });
    }
    else{
      this.toastr.error('Please fill out all required fields.');
    }
  }
}
