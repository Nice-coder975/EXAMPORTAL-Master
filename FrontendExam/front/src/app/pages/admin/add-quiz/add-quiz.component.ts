import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/category.service';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { QuizService } from '../../../services/quiz.service';
import { title } from 'node:process';

@Component({
  selector: 'app-add-quiz',
  templateUrl: './add-quiz.component.html',
  styleUrl: './add-quiz.component.css'
})
export class AddQuizComponent implements OnInit {

  categories = [
    {     
          cid:56,
         title:'program'
    }
  
    
  ];



  quizData = {
    title: '',
    description: '',
    maxMarks: '',
    numberOfQuestion: '',
    active: true,
    category: {
      cid: '',
    },
  };

  constructor(private _cat: CategoryService, private _snack:MatSnackBar,private _quiz:QuizService) { }
  ngOnInit(): void {
    this._cat.categories().subscribe(
      (data: any) => {
        // load category
        this.categories = data;
        console.log(this.categories);
      },
      (error) => {
        console.log(error);
        Swal.fire('Error!!', "Error in loading data from server", "error");
      }

    );
  }
  addQuiz(){
     console.log(this._quiz); 
    if(this.quizData.title.trim()=='' || this.quizData.title== null){
        this._snack.open("Title Required!! "," ",{
          duration:3000,
        });
        return;
    }

    // call a server
  this._quiz.addQuiz(this.quizData).subscribe(
    (data)=>{
      Swal.fire("Success",'Quiz is added ',"success");
      this.quizData = {
        title: '',
        description: '',
        maxMarks: '',
        numberOfQuestion: '',
        active: true,
        category: {
          cid: '',
        },
      };
    },
    (error)=>{
      Swal.fire('Error!!','Error while adding Quiz','error');
      console.log(error);
    }
  );


  }
}
