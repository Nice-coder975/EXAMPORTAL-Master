import { HttpClient } from '@angular/common/http'; 
import { Injectable, } from '@angular/core';
import baseUrl from './helper';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class LoginService {
  public loginStatusSubject=new Subject<boolean>();

  constructor(private http:HttpClient) { }

  public getCurrentUser(){
   

    return this.http.get(`${baseUrl}/current-user`
   );
    
  }




  // generate token

  public generateToken(loginData:any){
    return this.http.post(`${baseUrl}/generate-token`,loginData);
  }

  // public userLogin(loginData:any){
  //   return this.http.post(`${baseUrl}/login`,loginData);
  // }

  // login user

  public loginUser(token: string){
    localStorage.setItem('token',token);
    
    return true;
  }

  // isslogin
  // public isLoggedIn(){
  //   let tokenStr=localStorage.getItem("token")
  //   if(tokenStr==undefined || tokenStr=='' || tokenStr==null){
  //     return false;
  //   }else{
  //     return true;
  //   }
  // }

  // new login chatgpt wala

  public isLoggedIn(): boolean {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    let tokenStr = localStorage.getItem("token");
    return !(tokenStr === undefined || tokenStr === '' || tokenStr === null);
  } else {
    // Agar localStorage nahi hai (e.g. SSR ya testing), to logged in nahi maanenge
    return false;
  }
}


  // logout

  public logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return true;
  }

  // get token 

  public getToken(){
    return localStorage.getItem('token');
  }


  // ser user detail
  public setUser(user: any){
    localStorage.setItem("user",JSON.stringify(user));
  }

  // getUser

  // public getUser(){
  //   let userStr=localStorage.getItem("user");
  //   if(userStr!=null){
  //     return JSON.parse(userStr);
  //   }else{
  //     this.logout();
  //     return null;
  //   }
  // }

  // ne user chatgpt
  public getUser(): any {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    let userStr = localStorage.getItem("user");
    if (userStr) {
      return JSON.parse(userStr);
    }
  }
  return null;
}


  // user role
  // public getUserRole(){
  //   let user= this.getUser();
  //   return user.authorities[0].authority;
  // }
  ///// chat gpt wala
  getUserRole(): string {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user?.authorities?.[0]?.authority || '';
    } catch (e) {
      console.error('Failed to parse user object:', e);
      return '';
    }
  }
  return '';
}

}
