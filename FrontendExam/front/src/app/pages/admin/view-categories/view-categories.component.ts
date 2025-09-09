import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/category.service';

import Swal from 'sweetalert2';
import { Category } from '../../../components/category.model';


@Component({
  selector: 'app-view-categories',
  templateUrl: './view-categories.component.html',
  styleUrl: './view-categories.component.css'
})
export class ViewCategoriesComponent implements OnInit {


  // shirf categories =[ ] tha
categories:Category[]=[

];
isLoading:boolean=true;
 

 

  constructor(private _category:CategoryService){ }

  

  ngOnInit(): void {
      this._category.categories().subscribe((data:any)=>{
        
        this.categories=data;
        this.isLoading=false;
        console.log(this.categories);
      },
      (error)=>{
        console.log(error);
        this.isLoading=false;
        Swal.fire("Error !!","Error in loading data","error");
      }
    );
  }
}
