import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { QuestionService } from '../../../services/question.service';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.css'
})
export class AddQuestionComponent implements OnInit {
// public Editor=ClassicEditor;
  
  
  qId:any;
  qTitle: any;
  question = {
    quiz: {
        qId:''
      },
    content: '', 
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    answer: '',
  };

  constructor(private _route: ActivatedRoute, private _question: QuestionService,private _snack:MatSnackBar) {

  }
  ngOnInit(): void {
    this.qId = this._route.snapshot.params['qid'];
    console.log(this.qId);
    this.qTitle = this._route.snapshot.params['title'];
    this.question.quiz['qId']=this.qId;

    
  }

  formSubmit() {
    if (this.question.content.trim() == '' || this.question.content == null) {
      return;
    }
    if (this.question.option1.trim() == '' || this.question.option1 == null) {
      return;
    }

    if (this.question.option2.trim() == '' || this.question.option2 == null) {
      return;
    }
    if (this.question.answer.trim() == '' || this.question.answer == null) {
      return;
    }

    // form submit
    this._question.addQuestion(this.question).subscribe(
      (data: any) => {
        Swal.fire("Success", "Question Added . Add another one", 'success');
          this.question.content = '',
          this.question.option1 = '',
          this.question.option2 = '',
          this.question.option3 = '',
          this.question.option4 = '',
          this.question.answer = ''
      },
      (error) => {
        Swal.fire('Error', 'Error in adding question', 'error');
      }
    );
  }
  // delete question

  // deleteQuestion(qId: any){
  //   Swal.fire({
  //     icon:'info',
  //     showCancelButton:true,
  //     confirmButtonText:'Delete',
  //     title:'Are you sure , want to delete the question ? ',
  //   }).then((result)=>{
  //     if(result.isConfirmed){
  //       // confirm
  //       this._question.deleteQuestion(qId).subscribe(
  //         (data)=>{
  //           this._snack.open('Question Deleted','',{
  //             duration:3000,
  //           });
  //           this['questions']= this['questions'].filter((q: { quesId: any; })=>q.quesId !=qId);
  //         },
  //         (error)=>{
  //           this._snack.open('Error in deleting Question','',{
  //             duration:3000,
  //           });
  //           console.log(error);
  //         }
  //       );
  //     }
  //   });
  // }
}
