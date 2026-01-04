import { Injectable } from '@angular/core';
import { NgModel } from '@angular/forms';
import Studenti from '../types/student.type';

@Injectable({
  providedIn: 'root',
})
export class Students {
  students : Studenti[] =[
    {id: 1, fullname:"Anna Verdi", rate: 6},
    {id: 2, fullname:"Marco Rossi", rate: 2},
    {id: 3, fullname:"Nina Gialli", rate: 4},
    {id: 4, fullname:"Edlira Dico", rate: 5},
  ]

  getBest(stu: Studenti[]| null = null): Studenti | null{
    const _students = stu ?? this.students
    if(!_students.length) return null;
    let best =_students[0];
    for(const student of _students){
      if(student.rate > best.rate)
        best = student;
    }
    return best;
  }
  constructor(){}
  
}
