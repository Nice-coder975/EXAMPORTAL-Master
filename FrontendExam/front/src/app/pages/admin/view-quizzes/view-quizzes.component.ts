import { Component, OnInit } from '@angular/core';
import { QuizService } from '../../../services/quiz.service';
import Swal from 'sweetalert2';
import { Quiz } from '../../../components/Quiz';
import { map } from 'rxjs';



@Component({
  selector: 'app-view-quizzes',
  templateUrl: './view-quizzes.component.html',
  styleUrl: './view-quizzes.component.css'
})
export class ViewQuizzesComponent implements OnInit {


  quizzes: Quiz[] = [];




  constructor(private _quiz: QuizService) { }
  ngOnInit(): void {
    this._quiz.quizzes().subscribe(
      (data: Quiz[]) => {
        console.log("Data from API", data); 
         this.quizzes = data;
        console.log(this.quizzes);
      },
     
      (error: any) => { 
        console.log(error);
        Swal.fire('Error!!', 'Error in loading data!', 'error');
      }
     );
  }

  // delete
  deleteQuiz(qId: any) {
    Swal.fire({
      icon: 'info',
      title: "Are You Sure ?",
      confirmButtonText: 'Delete',
      showCancelButton: true,

    }).then((result) => {
      if (result.isConfirmed) {
        // delete
        this._quiz.deleteQuiz(qId).subscribe(
          (data) => {
            this.quizzes = this.quizzes.filter((quiz: { qId: any; }) => quiz.qId != qId);
            Swal.fire('Success !!', 'Quiz deleted', 'success');
          },
          (error) => {
            Swal.fire('Error !!', 'Error in deleted quiz ', 'error');
          }
        );
      }
    });
  }
}
