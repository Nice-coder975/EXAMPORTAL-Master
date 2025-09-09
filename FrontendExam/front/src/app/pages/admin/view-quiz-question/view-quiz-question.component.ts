import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionService } from '../../../services/question.service';
import { QuizQuestion } from '../../../components/quiz-question.model';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-quiz-question',
  templateUrl: './view-quiz-question.component.html',
  styleUrl: './view-quiz-question.component.css'
})
export class ViewQuizQuestionComponent implements OnInit {

  [x: string]: any;

  qId: any;
  qTitle:any;
  question  : QuizQuestion[]=[ ];
constructor(private _route:ActivatedRoute,private _question:QuestionService,private _snack:MatSnackBar){

}
ngOnInit(): void {
 this.qId = this._route.snapshot.params['qid'];
 this.qTitle=this._route.snapshot.params['title'];
 console.log(this.qId);
 console.log(this.qTitle);
 this._question.getQuestionsOfQuiz(this.qId).subscribe(
  (data:any)=>{
    console.log(data);
    this.question=data;
  },(error)=>{
    console.log(error);
  }
 );
}


// delete question

deleteQuestion(qId: any){
    Swal.fire({
      icon:'info',
      showCancelButton:true,
      confirmButtonText:'Delete',
      title:'Are you sure , want to delete the question ? ',
    }).then((result)=>{
      if(result.isConfirmed){
        // confirm
        this._question.deleteQuestion(qId).subscribe(
          (data)=>{
            this._snack.open('Question Deleted','',{
              duration:3000,
            });
            this.question= this.question.filter((q) => q.quesId != qId);
          },
          (error)=>{
            this._snack.open('Error in deleting Question','',{
              duration:3000,
            });
            console.log(error);
          }
        );
      }
    });
  }


}
