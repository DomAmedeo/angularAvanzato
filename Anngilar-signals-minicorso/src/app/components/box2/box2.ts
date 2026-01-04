import { SlicePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { CapitalizePipe } from '../../capitalize-pipe';
import { Students } from '../../services/students';
import Studenti from '../../types/student.type';


@Component({
  selector: 'box2',
  imports: [SlicePipe, UpperCasePipe, CapitalizePipe],
  templateUrl: './box2.html',
  styleUrl: './box2.css',
})
export class Box2 {

  world = 'angular'
  description = 'Perspiciatis incidunt pariatur et blanditiis doloremque corporis. Ut molestias ipsa perspiciatis sapiente voluptatem rerum et. Vitae ullam in aut. Occaecati dolore deserunt ullam. Laboriosam rerum qui vero corrupti tempore ratione minima. Aut quo distinctio fugit dicta.'

  students = inject(Students)

  studentList = signal<Studenti[]>([])

  ngOnInit(){
    this.studentList.set(this.students.students)
  }

  bestStudent= computed(() => this.students.getBest(this.studentList()))

  addStudent(){
    this.studentList.update(v => [...v, {id:5 ,fullname:"NUOVO STUDENTE", rate:10}] )
  }
}
