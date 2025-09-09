
import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/category.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-usidebar-user',
  templateUrl: './usidebar.component.html',
  styleUrls: ['./usidebar.component.css']
})
export class UsidebarComponent implements OnInit {
  categories: any;
 constructor(
  private _cat:CategoryService,
  private _snack:MatSnackBar,
 ){}

 ngOnInit(): void {
  this._cat.categories().subscribe(
    (data: any) => {
      this.categories = data.map((cat: { cid: any; title: any; description: any; }) => ({
    
  }));
      console.log('Category data from API:', data); // ← DEBUG
      this.categories = data.content || data; // Use data.content if it exists
    },
    (error) => {
      this._snack.open("Error in loading categories from server", "", {
        duration: 3000,
      });
    }
  );
}

}