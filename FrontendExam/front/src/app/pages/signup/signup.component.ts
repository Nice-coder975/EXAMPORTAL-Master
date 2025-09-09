import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import https from 'https';  


@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  constructor(private userService : UserService,private snack:MatSnackBar){}

   user={
    username:'',
    password:'',
    firstName:'',
    lastName:'',
    email:'',
    phone:''
  };


    formSubmit(){
      console.log(this.user);
      if(this.user.username=='' || this.user.username==null){
        this.snack.open("Username is required !!",'',{duration:3000,
          // verticalPosition:'top',
          // horizontalPosition:'right'
        });
        // alert('User is Required !!'); 
        return;
      }
      //addUser : userService
    
      
        this.userService.addUser(this.user)
       .subscribe(
          (data:any)=>{
            //success
            console.log(data)
            Swal.fire('Successfully done !!','User id is '+data.id,'success');
           // alert("success");
          },
          (error)=>{
            console.log(error)
            // alert('something Went Wrong');
            this.snack.open('something went wrong !!','',{
              duration:3000
            })
          }
        
        );

    } 

    //this.user

}
