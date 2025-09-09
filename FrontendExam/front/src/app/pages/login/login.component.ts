import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { log } from 'console';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  loginData = {
    username: '',
    password: '',
  };

  constructor(private snack: MatSnackBar, private login: LoginService, private router: Router,) { }

  ngOnInit(): void {

  }

  formSubmit() {
    console.log("login btn clicked");

    if (this.loginData.username.trim() == '' || this.loginData.username == null) {
      this.snack.open("Username is required !!", '', {
        duration: 3000,
      });
      return;
    }

    if (this.loginData.password.trim() == '' || this.loginData.password == null) {
      this.snack.open("password is required !!", '', {
        duration: 3000,
      });
      return;
    }


    // request vswrver to generate token

    this.login.generateToken(this.loginData).subscribe(
      (data: any) => {
        console.log('success');
        console.log(data);

        ///////////////////kiya gaya hai....
        this.router.navigate(['admin']);
        this.login.loginStatusSubject.next(true);
        // login
        this.login.loginUser(data.token);


        this.login.getCurrentUser().subscribe(
          (user:any)=>{
            this.login.setUser(user);
            console.log(user);
            // redirect  ...ADMIN  admin-dashboard 

            if(this.login.getUserRole()=="ADMIN"){
                // admin dashboard
                 //window.location.href='/admin';
                this.router.navigate(['admin']);
                this.login.loginStatusSubject.next(true);
            }else if(this.login.getUserRole()=='NORMAL'){
               //window.location.href='/user-dashboard';
                // normal dashboard
                this.router.navigate(['user-dashboard/0']);
                this.login.loginStatusSubject.next(true);
            }else{
              this.login.logout();
            }


          }
        );


        /////////////////////////////////new///////////////////////////////////////////////////////////

        




      },
      (error) => {
        console.log('error');
        console.log(error);
        this.snack.open("Invalid Details !! Try again ", '', {
          duration: 3000,
        });
      }
    );



  }


}
