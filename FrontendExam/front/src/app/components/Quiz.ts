export interface Quiz{
  qId:number;
  title:string;
  description:string;
  maxMarks:string;
  numberOfQuestion:string;
  active:boolean;
  category:{
    title:string;
  }
}