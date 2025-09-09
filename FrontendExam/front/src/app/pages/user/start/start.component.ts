import { LocationStrategy } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionService } from '../../../services/question.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-start',
  templateUrl: './start.component.html',
  styleUrl: './start.component.css'
})
export class StartComponent implements OnInit {
  qid: any;
  questions: any;

  marksGot=0 ;
  correctAnswers= 0;
  attempted = 0;
  isSubmit = false;

  timer: any;

  constructor(private locationSt: LocationStrategy, private _route: ActivatedRoute, private _question: QuestionService) { }

  ngOnInit(): void {
    this.preventBackButton();
    this.qid = this._route.snapshot.params['qid'];
    this.loadQuestion();

  }
  loadQuestion() {
    this._question.getQuestionsOfQuizForTest(this.qid).subscribe(
      (data: any) => {
        this.questions = data;
        console.log("*****************************",this.questions);
        this.timer = this.questions.length * 2 * 60;

        // this.questions.forEach((q: { [x: string]: string; }) => {
        //   q['givenAnswer'] = '';
        // });
 
          
        this.startTimer();
      },
      (error) => {
        Swal.fire("Error", "Error in loading question of quiz", 'error');
      }
    );
  }

  preventBackButton() {
    history.pushState(null, '', location.href); 
    this.locationSt.onPopState(() => {
      history.pushState(null, '', location.href);
    });
  }


  submitQuiz() {
    Swal.fire({
      title: "Do you want to submit the quiz?",
      showCancelButton: true,
      confirmButtonText: "Submit",
      icon: 'info',
    }).then((e) => {
      if (e.isConfirmed) {
        // calculate
        

     this.evalQuiz();

      }
    });
  }
  startTimer() {
    let t = window.setInterval(() => {
      if (this.timer <= 0) {
        this.evalQuiz();
        clearInterval(t);
      } else {
        this.timer--;
      }
    }, 1000);
  }

  getFormattedTime() {
    let mm = Math.floor(this.timer / 60);
    let ss = this.timer - mm * 60;
    return `${mm} min : ${ss} seconds`;
  }

  evalQuiz(){

    // call to server
    this._question.evalQuiz(this.questions).subscribe(
      (map:any)=>{
        console.log(map);
        this.marksGot= parseFloat(Number(map.marksGot).toFixed(2));
        this.correctAnswers=map.correctAnswers;
        this.attempted=map.attempted;
        this.isSubmit=true;
      },
      (error)=>{
        console.log(error);
      }
    )

    // uncomment hi rkhna hai
    this.isSubmit = true;

    this.questions.forEach((q:any) => {
      console.log("=======",q.givenAnswer);
      console.log("=======",q.answer);


      if (String(q.givenAnswer).trim() === String(q.answer).trim()) {
        this.correctAnswers ++;
        let marksSingle = this.questions[0].quiz.maxMarks / this.questions.length;
        this.marksGot += marksSingle;
      }

      if (q.givenAnswer.trim() != '') {
        this.attempted++;
      }
    });
    console.log('Correct Answer :' + this.correctAnswers);
    console.log('Marks Got : ' + this.marksGot);
    console.log('attempted : ' + this.attempted);

    console.log(this.questions);
  }


  printPage(){
    window.print();
  }

}
