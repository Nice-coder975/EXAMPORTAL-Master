import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Observable, of } from 'rxjs';
import { Category } from '../components/category.model';


@Injectable({
  providedIn: 'root'
})
export class CategoryService {

   constructor(private _http:HttpClient) { }
  //   // load all the category
  //   public categories(){
  //       return this._http.get(`${baseUrl}/category/`);
  //   }

  // // add new category

  public addCategory(category: any){
    return this._http.post(`${baseUrl}/category/`,category);
  }

  /////////////////////// new//////////////////////////////

  categories():Observable<Category[] >{
    return this._http.get<Category[]>(`${baseUrl}/category/`);
  }
}
