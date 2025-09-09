import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Observable } from 'rxjs';
import { QuizQuestion } from '../components/quiz-question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  constructor(private _http:HttpClient) { }

  public getQuestionsOfQuiz(qid: any){
    return this._http.get(`${baseUrl}/question/quiz/all/${qid}`);
  }

  /////////////////////////////new/////////////////////////

  // public getQuestionsOfQuiz(qid: any):Observable<QuizQuestion[]> {
  //   return this._http.get<QuizQuestion[]>(`${baseUrl}/question/quiz/all/${qid}`);

  // }

  //////////////////////////////////////////////////////////////////
  public getQuestionsOfQuizForTest(qid: any){
    return this._http.get(`${baseUrl}/question/quiz/${qid}`);
  }

  // add a question

  public addQuestion(question: any){
    return this._http.post(`${baseUrl}/question/`,question);
  }

  // delete question
  public deleteQuestion(questionId: any){
    return this._http.delete(`${baseUrl}/question/${questionId}`);
  }

  // eval quiz
  public evalQuiz(questions: any){
    return this._http.post(`${baseUrl}/question/eval-quiz`,questions);
  }
}
