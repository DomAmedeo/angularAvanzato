import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Counter } from './components/counter/counter';
import { Box } from './components/box/box';
import { Box2 } from './components/box2/box2';
import { HttpServer } from './components/http-server/http-server';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Counter,Box, Box2, HttpServer],
  templateUrl: './app5.html',
  styles:` .students{
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.student{
    padding: 10px;
    background-color: lightblue;
}`,
})
export class App {
  protected readonly title = signal('ccc');

  x= 10;

  students = signal([
    {id:1,fn:"Mario",ln:"Rossi"},
    {id:2,fn:"Vincenzo",ln:"Blu"},
    {id:3,fn:"Nicola",ln:"Di Bari"}
  ])

  counter = signal(0)
  doubleCounter= computed(()=> this.counter()*2)

  number = signal(10)


  increaseCounter(){
    this.counter.update( v => v+1 )
  }
  decreaseCounter(){
    this.counter.update( v => v-1 )
  }

  setCounter(v : number){
    this.counter.set(v)
  }

  addStudent(){
    const id = this.students().length+1;
    const newStudent= {
      id, fn:"New fn Student" +id , 
      ln:"New ln Student" + id 
    }
    this.students.update(v => [... v, newStudent] )
  }

  UpdateStudentInfo(id: number){
    this.students.update(v => v.map(student => student.id ===id? {...student, ln:"Green"}: student))
  }

  orderStudentByRandom(){
    this.students.update(v => v.sort(() => Math.random() - 0.5))
  }

  text = signal("")
  text2 = signal("")

  setText2(e : Event){
    // if(e.target instanceof HTMLInputElement){
    //   this.text2.set(e.target.value)
    // }
    this.text2.set((e.target as HTMLInputElement).value)
  }

  startCounter = signal(100)
  increaseStartCounter(){
    this.startCounter.update(v => v + 50)
  }

  messageRecived = signal("")
  onMessageRecived(e : {message: string}){
    this.messageRecived.set(e.message)
  }
}
